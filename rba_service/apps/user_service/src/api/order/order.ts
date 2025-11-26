import { OrderStatus } from 'generated/client';
import { Order as OrderType } from '@rba_service/types';
import axios, { AxiosInstance } from 'axios';
export class Order {
  OrderStatusRank: Record<OrderStatus, number> = {
    [OrderStatus.CREATED]: 1,
    [OrderStatus.ACCEPTED_BY_RESTAURANT]: 2,
    [OrderStatus.CANCELLED_BY_RESTAURANT]: 3,
    [OrderStatus.ORDER_READY]: 4,
    [OrderStatus.USER_CANCELLED]: 5,
    [OrderStatus.DRIVER_CANCELLED]: 6,
    [OrderStatus.ORDER_PICKED]: 7,
    [OrderStatus.ORDER_VERIFIED]: 8,
    [OrderStatus.ORDER_DELIVERED]: 9,
    [OrderStatus.ORDER_FINISHED]: 10,
  };

  private orderAPI: AxiosInstance;

  constructor() {
    let url = process.env.ORDER_SERVICE_URL as string;
    this.orderAPI = axios.create({ baseURL: `${url}/orders/` });
  }
  async getOrder(orderId: string): Promise<OrderType | null> {
    try {
      const order = await this.orderAPI.get(`/${orderId}`);
      return order.data.data as OrderType;
    } catch (err) {
      console.log(`[ORDER SERVICE] Failed to get order details ${err}`);
      return null;
    }
  }
}
