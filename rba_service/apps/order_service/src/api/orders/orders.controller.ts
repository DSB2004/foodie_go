import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  // @GrpcMethod('OrderService', 'VerifyByUser')
  // async handleVerifyByUser(data: OrderVerifyRequest) {
  //   return await this.service.verifyUserOrder(data);
  // }
  // @GrpcMethod('OrderService', 'GetPaymentByRequestId')
  // async handleVerifyByRestaurant(data: OrderVerifyRequest) {
  //   return await this.service.verifyRestaurantOrder(data);
  // }
}
