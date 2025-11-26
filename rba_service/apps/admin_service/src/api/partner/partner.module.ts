import { Module } from '@nestjs/common';
import { PartnerController } from './partner.controller';
import { PartnerService } from './partner.service';
import { KafkaProducer } from 'src/kafka/kafka.producer';
@Module({
  controllers: [PartnerController],
  providers: [PartnerService, KafkaProducer],
})
export class PartnerModule {}
