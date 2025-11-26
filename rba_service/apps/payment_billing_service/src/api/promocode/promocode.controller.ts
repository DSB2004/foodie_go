import { Controller } from '@nestjs/common';
import { PromocodeService } from './promocode.service';
import { GrpcMethod } from '@nestjs/microservices';
import {
  PromocodeCreateDetails,
  PromocodeDeleteDetails,
  PromocodeGetRequest,
  PromocodeUpdateDetails,
} from '@rba_service/protos';

@Controller()
export class PromocodeController {
  constructor(private readonly service: PromocodeService) {}
  @GrpcMethod('PaymentService', 'GetPromocodes')
  async handleGetPromocode(data: PromocodeGetRequest) {
    return await this.service.getPromocodes(data);
  }

  @GrpcMethod('PaymentService', 'CreatePromocode')
  async handleCreatePromocode(data: PromocodeCreateDetails) {
    return await this.service.createPromocode(data);
  }

  @GrpcMethod('PaymentService', 'UpdatePromocode')
  async handleUpdatePromocode(data: PromocodeUpdateDetails) {
    return await this.service.updatePromocode(data);
  }

  @GrpcMethod('PaymentService', 'DeletePromocode')
  async handleBillingDetails(data: PromocodeDeleteDetails) {
    return await this.service.deletePromocode(data);
  }
}
