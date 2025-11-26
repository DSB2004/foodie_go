import { Module } from '@nestjs/common';
import { KafkaProducer } from './kafka.prducer';

@Module({
  providers: [KafkaProducer],
  exports: [KafkaProducer],
})
export class KafkaModule {}
