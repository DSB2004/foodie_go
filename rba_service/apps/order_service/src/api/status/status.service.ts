import { Injectable } from '@nestjs/common';
import { OrderStatus } from 'generated/client';
import { db } from 'src/lib/prisma';

@Injectable()
export class StatusService {
  async handleOrderPicked(data: { orderId: string }) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          status: OrderStatus.ORDER_PICKED,
        },
      });
    } catch (err) {
      console.error('[ORDER STATUS CONSUMER] Failed to update the status to ');
    }
  }
  async handleOrderReady(data: { orderId: string }) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          status: OrderStatus.ORDER_READY,
        },
      });
    } catch (err) {
      console.error('[ORDER STATUS CONSUMER] Failed to update the status to ');
    }
  }
  async handleOrderDelivered(data: { orderId: string }) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          status: OrderStatus.ORDER_DELIVERED,
        },
      });
    } catch (err) {
      console.error('[ORDER STATUS CONSUMER] Failed to update the status to ');
    }
  }

  async handleOrderFinished(data: { orderId: string }) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          status: OrderStatus.ORDER_FINISHED,
        },
      });
    } catch (err) {
      console.error('[ORDER STATUS CONSUMER] Failed to update the status to ');
    }
  }

  async handleRestaurantAccepted(data: { orderId: string }) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          status: OrderStatus.ACCEPTED_BY_RESTAURANT,
        },
      });
    } catch (err) {
      console.error('[ORDER STATUS CONSUMER] Failed to update the status to ');
    }
  }

  async handleRestaurantCancelled(data: { orderId: string }) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          status: OrderStatus.CANCELLED_BY_RESTAURANT,
        },
      });
    } catch (err) {
      console.error('[ORDER STATUS CONSUMER] Failed to update the status to ');
    }
  }
}
