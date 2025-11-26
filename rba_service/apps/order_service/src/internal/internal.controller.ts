import { Get, Controller, Param } from '@nestjs/common';

import { InternalService } from './internal.service';
import { GrpcMethod } from '@nestjs/microservices';
import { OrderRequest } from '@rba_service/protos';

@Controller('internal')
export class InternalController {
  constructor(private readonly service: InternalService) {}

  @GrpcMethod('OrderService', 'GetOrderDetail')
  async handleOrderDetails(params: OrderRequest) {
    return await this.service.getOrder(params);
  }

  @GrpcMethod('OrderService', 'GetOrderVerification')
  async handleOrderVerification(params: OrderRequest) {
    return await this.service.getOrderVerification(params);
  }
  @GrpcMethod('OrderService', 'GetOrderStatus')
  async handleOrderStatus(params: OrderRequest) {
    return await this.service.getOrderStatus(params);
  }
}
