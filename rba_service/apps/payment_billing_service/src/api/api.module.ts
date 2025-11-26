import { Module } from '@nestjs/common';
import { PaymentModule } from './payment/payment.module';
import { PromocodeModule } from './promocode/promocode.module';
import { VerificationModule } from './verification/verification.module';

@Module({
  imports: [PaymentModule, PromocodeModule, VerificationModule],
})
export class ApiModule {}
