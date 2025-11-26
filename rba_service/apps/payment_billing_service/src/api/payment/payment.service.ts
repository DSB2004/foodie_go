import { Injectable } from '@nestjs/common';
import { OrderCreatedDto, OrderPlacedDto } from './payment.dto';
import { db, Status as DBStatus, PaymentMethod } from 'src/lib/prisma';

import {
  RequestId,
  OrderId,
  BillingRequest,
  PaymentResponse,
  BillingResponse,
  PaymentOrderResponse,
  Status,
  OrderCreationStatus,
} from '@rba_service/protos';
import { Payment } from './payment';
import {
  OrderPlacedKafkaPayload,
  PaymentMode,
  PaymentInitializedKafkaPayload,
  PaymentInitializedKafkaEvent,
} from '@rba_service/types';
import { KafkaProducer } from 'src/kafka/kafka..producer';
@Injectable()
export class PaymentService {
  constructor(
    private readonly payment: Payment,
    private readonly producer: KafkaProducer,
  ) {}

  async orderPlaced({
    requestId,
    restaurantId,
    userId,
    cart,
    tip,
    addressId,
    paymentMethod,
  }: OrderPlacedKafkaPayload) {
    try {
      console.log('[PAYMENT CONSUMER] Payment entry initialized');
      await db.$transaction(async (prisma) => {
        const bill = await this.getBillingDetails({
          userId,
          restaurantId,
          addressId,
          products: cart.map((ele) => {
            return { productId: ele.dishId, ...ele };
          }),
          tip,
        });
        if (!bill.bill) {
          console.warn('[PAYMENT CONSUMER] Failed to create payment object');
          return;
        }
        let razorPayOrderId: any = null;
        if (paymentMethod === PaymentMethod.UPI) {
          razorPayOrderId = this.payment.createOrderId({
            total: bill.bill.total,
            requestId,
          });
        }

        const payment = await db.payment.create({
          data: {
            requestId,
            userId,
            restaurantId,
            razorPayOrderId: razorPayOrderId,
            ...bill.bill,
          },
        });

        await this.producer.produce(PaymentInitializedKafkaEvent, [
          { requestId, paymentId: payment.id, total: payment.total, payment },
        ]);
        
        console.log('[PAYMENT CONSUMER] Created an payment entry');
      });

      return true;
    } catch (err) {
      console.error('[PAYMENT CONSUMER] Failed to place order');
      return false;
    }
  }

  async paymentByRequestId({ requestId }: RequestId): Promise<PaymentResponse> {
    try {
      const payment = await db.payment.findUnique({
        where: {
          requestId,
        },
      });

      if (!payment) {
        return { message: 'Payment not found' };
      }

      return {
        message: 'Payment by request Id',
        payment: {
          ...payment,

          status: payment.status.toString(),
          orderId: payment.requestId || undefined,
          paymentOrderId: payment.requestId || undefined,

          // transactionId: payment.transactionId || undefined,
          promoCodeId: payment.promoCodeId || undefined,
          refundId: payment.refundId || undefined,
          webhookContent: (payment.webhookContent as string) || undefined,
          errorMessage: payment.errorMessage || undefined,
          createdAt: payment.createdAt.toISOString(),
          updatedAt: payment.updatedAt.toISOString(),
        },
      };
    } catch (err) {
      return { message: 'Failed to get payment' };
    }
  }

  async getBillingDetails(data: BillingRequest): Promise<BillingResponse> {
    console.log(data);
    return await this.payment.billCalculation({
      list: data.products,
      ...data,
    });
  }
}
