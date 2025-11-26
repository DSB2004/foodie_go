import { Module } from '@nestjs/common';
import { VerificationService } from './verification.service';
import { VerificationController } from './verification.controller';
import { KafkaProducer } from 'src/kafka/kafka..producer';

@Module({
  providers: [VerificationService, KafkaProducer],
  controllers: [VerificationController],
})
export class VerificationModule {}
