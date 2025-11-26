import { BadRequestException, Injectable } from '@nestjs/common';

import { db, Status } from 'src/lib/prisma';
import { VerificationMode } from 'generated/prisma';
import {
  PaymentEvent,
  PaymentStatus,
  PaymentVerified,
  PaymentFailed,
} from 'src/app.types';
import { KafkaProducer } from 'src/kafka/kafka..producer';
import {
  ManualVerificationRequest,
  ManualVerificationResponse,
} from '@rba_service/protos';
import { GrpcMethod } from '@nestjs/microservices';
import {
  PaymentVerifiedKafkaEvent,
  PaymentVerifiedKafkaPayload,
} from '@rba_service/types';
@Injectable()
export class VerificationService {
  constructor(private readonly producer: KafkaProducer) {}

  // async webhookVerification(data: PaymentEvent) {
  //   const { event, payload } = data;
  //   const { id, amount, order_id, notes } = payload.payment.entity;

  //   console.info(
  //     '[PAYMENT VERIFICATION WEBHOOK] Received for',
  //     payload.payment.entity,
  //   );

  //   const payment = await db.payment.findUnique({
  //     where: {
  //       requestId: notes.requestId,
  //     },
  //   });

  //   if (!payment) {
  //     console.warn(`[PAYMENT VERIFICATION WEBHOOK] Payment object not found`);
  //     return;
  //   }

  //   if (payment.verified) {
  //     console.info(
  //       '[PAYMENT VERIFICATION WEBHOOK] Payment has been already verified, duplicate event occured',
  //     );
  //   }

  //   if (event === PaymentStatus.FAILED) {
  //     console.warn(
  //       `[PAYMENT VERIFICATION WEBHOOK] Payment for payment order ${order_id} Failed`,
  //     );
  //     await db.payment.update({
  //       where: {
  //         requestId: notes.requestId,
  //         paymentOrderId: order_id,
  //       },
  //       data: {
  //         transactionId: id,
  //         webhookContent: data as any,
  //         status: Status.FAILED,
  //       },
  //     });
  //     await this.producer.produce(PaymentFailed, [
  //       { requestId: notes.requestId },
  //     ]);
  //   } else if (event === PaymentStatus.AUTHORISED) {
  //     console.info(
  //       `[PAYMENT VERIFICATION WEBHOOK] Payment for payment order id ${order_id} Authorized`,
  //     );
  //     await db.payment.update({
  //       where: {
  //         requestId: notes.requestId,
  //         paymentOrderId: order_id,
  //       },
  //       data: {
  //         transactionId: id,
  //         webhookContent: data as any,
  //         status: Status.AUTHORIZED,
  //       },
  //     });
  //   } else if (event === PaymentStatus.CAPTURED) {
  //     console.info(
  //       `[PAYMENT VERIFICATION WEBHOOK] Payment for payment order id ${order_id} Captured`,
  //     );

  //     const total = payment.total;
  //     const net = amount / 100;
  //     let amountVerified = false;
  //     if (net < total) {
  //       console.warn(
  //         `[PAYMENT VERIFICATION WEBHOOK] Insufficient amount sent for order ${payment.orderId}`,
  //       );
  //     } else {
  //       amountVerified = true;
  //     }
  //     const res = await db.$transaction(async (prisma) => {
  //       await prisma.payment.update({
  //         where: {
  //           requestId: notes.requestId,
  //           paymentOrderId: order_id,
  //         },
  //         data: {
  //           transactionId: id,
  //           webhookContent: data as any,
  //           status: Status.CAPTURED,
  //           verified: amountVerified,
  //         },
  //       });

  //       if (amountVerified && payment.promoCodeId !== null) {
  //         const promocode = await prisma.promocode.findUnique({
  //           where: {
  //             id: payment.promoCodeId,
  //           },
  //         });
  //         if (!promocode) {
  //           console.warn(
  //             `[PAYMENT VERIFICATION WEBHOOK] Promocode code not found`,
  //           );
  //           return false;
  //         }
  //         await prisma.promocode.update({
  //           where: {
  //             id: payment.promoCodeId,
  //           },
  //           data: {
  //             usage: promocode.usage + 1,
  //           },
  //         });
  //       }
  //       return true;
  //     });

  //     if (!res) {
  //       await this.producer.produce(PaymentFailed, [
  //         { requestId: notes.requestId },
  //       ]);
  //     }
  //     await this.producer.produce(PaymentVerified, [
  //       { requestId: notes.requestId },
  //     ]);
  //   }
  // }
  async manualVerification({
    requestId,
    partnerId,
    amountPaid,
  }: ManualVerificationRequest): Promise<ManualVerificationResponse> {
    console.log('[MANUAL VERIFICATION]');
    return await db.$transaction(async (prisma) => {
      const payment = await prisma.payment.findUnique({
        where: { requestId },
      });

      if (!payment) {
        console.error(
          `[PAYMENT VERIFICATION] Payment object not found while manual verification of payment`,
        );
        return {
          message: 'Manual verification failed, Payment not found',
        };
      }

      const amount = payment.total;
      if (amount > amountPaid) {
        throw new BadRequestException({
          message: 'Verification failed! Incorrect amount added',
        });
      }

      await prisma.manualVerification.create({
        data: {
          requestId,
          amount: amountPaid,
          partnerId,
        },
      });

      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          verified: true,
          status: Status.VERIFIED,
          verificationMode: VerificationMode.MANUAL,
        },
      });

      const details: PaymentVerifiedKafkaPayload = {
        requestId: payment.requestId,
      };

      await this.producer.produce(PaymentVerifiedKafkaEvent, [details]);

      return { details, message: 'Payment has been verified manually' };
    });
  }
}
