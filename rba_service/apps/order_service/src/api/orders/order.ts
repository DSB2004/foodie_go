import { OrderStatus } from 'generated/client';

export class Order {
  private readonly digits: string = '0123456789';
  generateOTP(length: number = 6): string {
    let otp = '';
    for (let i = 0; i < length; i++) {
      otp += this.digits[Math.floor(Math.random() * this.digits.length)];
    }
    return otp;
  }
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
}
