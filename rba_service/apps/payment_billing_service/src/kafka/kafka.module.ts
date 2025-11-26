import { Module } from '@nestjs/common';
import { KafkaProducer } from './kafka..producer';
import { KafkaConsumer } from './kafka.consumer';

@Module({})
export class KafkaModule {
  exports: [KafkaProducer, KafkaConsumer];
}
