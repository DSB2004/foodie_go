import { Controller } from '@nestjs/common';
import { VerificationService } from './verification.service';
import { GrpcMethod } from '@nestjs/microservices';
import { ManualVerificationRequest } from '@rba_service/protos';
@Controller('verification')
export class VerificationController {
  constructor(private readonly service: VerificationService) {}

  @GrpcMethod('PaymentService', 'ManualVerification')
  async handleWebhookVerification(body: ManualVerificationRequest) {
    return await this.service.manualVerification(body);
  }
}
