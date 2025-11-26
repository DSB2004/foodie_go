import { GrpcMethod } from '@nestjs/microservices';
import { OrderId, RequestId, BillingRequest } from '@rba_service/protos';
import { PaymentService } from './payment.service';
import { Controller } from '@nestjs/common';

@Controller()
export class PaymentController {
  constructor(private readonly service: PaymentService) {}
  @GrpcMethod('PaymentService', 'GetPaymentByRequestId')
  async handleGetOrderByRequestId({ requestId }: RequestId) {
    return await this.service.paymentByRequestId({ requestId });
  }

  @GrpcMethod('PaymentService', 'GetBillingInfo')
  async handleBillingDetails(data: BillingRequest) {
    return await this.service.getBillingDetails(data);
  }
}
