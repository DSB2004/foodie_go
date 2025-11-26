import { Injectable } from '@nestjs/common';
import { db, OrderStatus } from 'src/lib/prisma';
import { Order } from './order';
import {
  OrderDeliveredKafkaPayload,
  OrderPickedKafkaPayload,
  OrderPlacedKafkaPayload,
  OrderReadyKafkaPayload,
  RestaurantAcceptedKafkaPayload,
  PaymentInitializedKafkaPayload,
  DriverAcceptedKafkaPayload,
  DriverRequestedKafkaEvent,
} from '@rba_service/types';
import { KafkaProducer } from 'src/kafka/kafka.producer';

@Injectable()
export class OrdersService {
  constructor(private readonly producer: KafkaProducer) {}

  async createOrder(data: OrderPlacedKafkaPayload) {
    try {
      const order = await db.$transaction(async (prisma) => {
        const details = await prisma.order.create({
          data: {
            requestId: data.requestId,
            userId: data.userId,
            restaurantId: data.restaurantId,
            addressId: data.addressId,
          },
        });
        const products = data.cart.map((product) => {
          return {
            orderId: details.id,
            productId: product.dishId,
            quantity: product.quantity,
          };
        });
        await prisma.orderProduct.createMany({
          data: products,
        });
        const userOtp = Math.floor(100000 + Math.random() * 900000).toString();
        const restaurantOtp = Math.floor(
          100000 + Math.random() * 900000,
        ).toString();

        await prisma.orderVerification.create({
          data: {
            orderId: details.id,
            userOtp,
            restaurantOtp,
          },
        });
        return details;
      });
      console.info(`[ORDER CONSUMER] Order ${order.id} created`);
    } catch (err) {
      console.log(err);
      console.error(`[ORDER CONSUMER] Order  creation failed `);
      return false;
    }
  }

  async assignDriver(data: DriverAcceptedKafkaPayload) {
    const { requestId, partnerId } = data;

    try {
      await db.order.update({
        where: {
          requestId,
        },
        data: {
          partnerId,
        },
      });
      console.info(`[ORDER CONSUMER] Partner assigned for Order ${requestId}`);
    } catch (err) {
      console.log(err);
      console.error(
        `[ORDER CONSUMER] Partner assigned failed for Order ${requestId}`,
      );
      return false;
    }
  }
  async acceptedOrder(data: RestaurantAcceptedKafkaPayload) {
    const { requestId } = data;
    try {
      const order = await db.$transaction(async (prisma) => {
        return await prisma.order.update({
          where: {
            requestId,
          },
          data: {
            status: OrderStatus.ACCEPTED_BY_RESTAURANT,
          },
        });
      });
      await this.producer.produce(DriverRequestedKafkaEvent, [{ requestId }]);
      console.info(`[ORDER CONSUMER] Order ${order.id} accepted by restaurant`);
    } catch (err) {
      console.error(`[ORDER CONSUMER] Order  creation failed `);
      return false;
    }
  }

  async rejectedOrder(data: RestaurantAcceptedKafkaPayload) {
    const { requestId } = data;
    try {
      const order = await db.$transaction(async (prisma) => {
        return await prisma.order.update({
          where: {
            requestId,
          },
          data: {
            status: OrderStatus.CANCELLED_BY_RESTAURANT,
          },
        });
      });
      console.info(`[ORDER CONSUMER] Order ${order.id} rejected by restaurant`);
    } catch (err) {
      console.error(`[ORDER CONSUMER] Order  creation failed `);
      return false;
    }
  }

  async orderReady(data: OrderReadyKafkaPayload) {
    const { requestId } = data;
    try {
      const order = await db.$transaction(async (prisma) => {
        return await prisma.order.update({
          where: {
            requestId,
          },
          data: {
            status: OrderStatus.ORDER_READY,
          },
        });
      });
      console.info(`[ORDER CONSUMER] Order ${order.id} ready`);
    } catch (err) {
      console.error(`[ORDER CONSUMER] Order status update to ready failed `);
      return false;
    }
  }
  async orderDelivered(data: OrderDeliveredKafkaPayload) {
    const { requestId } = data;
    try {
      const order = await db.$transaction(async (prisma) => {
        return await prisma.order.update({
          where: {
            requestId,
          },
          data: {
            status: OrderStatus.ORDER_DELIVERED,
          },
        });
      });
      console.info(`[ORDER CONSUMER] Order ${order.id} delivered`);
    } catch (err) {
      console.error(
        `[ORDER CONSUMER] Order status update to delivered failed `,
      );
      return false;
    }
  }
  async orderPicked(data: OrderPickedKafkaPayload) {
    const { requestId } = data;
    try {
      const order = await db.$transaction(async (prisma) => {
        return await prisma.order.update({
          where: {
            requestId,
          },
          data: {
            status: OrderStatus.ORDER_PICKED,
          },
        });
      });
      console.info(`[ORDER CONSUMER] Order ${order.id} picked`);
    } catch (err) {
      console.error(`[ORDER CONSUMER] Order status update to picked failed `);
      return false;
    }
  }
  async verifyRestaurantOrder(data: { requestId: string }) {
    try {
      const order = await db.order.findUnique({
        where: {
          requestId: data.requestId,
        },
      });
      if (!order) {
        console.warn('Not order found with this entry');
        return;
      }

      await db.$transaction(async (prisma) => {
        await prisma.orderVerification.update({
          where: {
            orderId: order.id,
          },
          data: {
            verifiedByRestaurant: true,
          },
        });
      });
      console.warn('Restaurant has been verified');
      return;
    } catch (err) {
      console.warn('Failed to mark restaurant verified');
    }
  }
  async verifyUserOrder(data: { requestId: string }) {
    try {
      const order = await db.order.findUnique({
        where: {
          requestId: data.requestId,
        },
      });
      if (!order) {
        console.warn('Not order found with this entry');
        return;
      }

      await db.$transaction(async (prisma) => {
        await prisma.orderVerification.update({
          where: {
            orderId: order.id,
          },
          data: {
            verifiedByUser: true,
          },
        });
      });
      console.warn('User has been verified');
      return;
    } catch (err) {
      console.warn('Failed to mark user verified');
    }
  }

  async paymentInitialzed(data: PaymentInitializedKafkaPayload) {
    try {
      const order = await db.order.findUnique({
        where: {
          requestId: data.requestId,
        },
      });
      if (!order) {
        console.warn('Not order found with this entry');
        return;
      }

      await db.$transaction(async (prisma) => {
        await prisma.order.update({
          where: {
            requestId: order.id,
          },
          data: {
            paymentId: data.paymentId,
          },
        });
      });
      console.warn('[PAYMENT INITIALIZED] Added payment id');
      return;
    } catch (err) {
      console.warn('[PAYMENT INITIALIZED] Failed to added payment id');
    }
  }
}
