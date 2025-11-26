import { Injectable } from '@nestjs/common';
import { redis } from 'src/lib/redis';
import { type Order as OrderType, OrderStatus } from '@rba_service/types';

@Injectable()
export class OrdersService {}

export class Order {
  private createKey(orderId: string) {
    return `order-id:${orderId}`;
  }
  // private OrderTransitions: Record<OrderStatus, OrderStatus[]> = {
  //   [OrderStatus.CREATED]: [
  //     OrderStatus.ACCEPTED_BY_RESTAURANT,
  //     OrderStatus.REJECTED_BY_RESTAURANT,
  //   ],
  //   [OrderStatus.ACCEPTED_BY_RESTAURANT]: [
  //     OrderStatus.DRIVER_REQUESTED,
  //     OrderStatus.USER_CANCELLED,
  //     OrderStatus.DRIVER_CANCELLED,
  //   ],
  //   [OrderStatus.DRIVER_REQUESTED]: [
  //     OrderStatus.DRIVER_ASSIGNED,
  //     OrderStatus.USER_CANCELLED,
  //     OrderStatus.DRIVER_CANCELLED,
  //   ],
  //   [OrderStatus.DRIVER_ASSIGNED]: [
  //     OrderStatus.ORDER_READY,
  //     OrderStatus.USER_CANCELLED,
  //     OrderStatus.DRIVER_CANCELLED,
  //   ],
  //   [OrderStatus.ORDER_READY]: [OrderStatus.ORDER_PICKED],
  //   [OrderStatus.ORDER_PICKED]: [OrderStatus.ORDER_VERIFIED],
  //   [OrderStatus.ORDER_VERIFIED]: [OrderStatus.ORDER_DELIVERED],
  //   [OrderStatus.ORDER_DELIVERED]: [OrderStatus.ORDER_FINISHED],

  //   [OrderStatus.CANCELLED_BY_RESTAURANT]: [],
  //   [OrderStatus.DRIVER_CANCELLED]: [], // no transitions
  //   [OrderStatus.USER_CANCELLED]: [],
  //   [OrderStatus.ORDER_FINISHED]: [],
  // };

  // campare(from: OrderStatus, to: OrderStatus): boolean {
  //   return this.OrderTransitions[from]?.includes(to) ?? false;
  // }

  // async updateOrder(data: OrderType) {
  //   const key = this.createKey(data.orderId);
  //   await redis.set(key, JSON.stringify(data));
  // }

  // async getOrder(orderId: string): Promise<OrderType> {
  //   const key = this.createKey(orderId);
  //   const res = await redis.get(key);
  //   if (!res || res == null) throw 'Order not found';
  //   const order: OrderType = JSON.parse(res);
  //   return order;
  // }
}
