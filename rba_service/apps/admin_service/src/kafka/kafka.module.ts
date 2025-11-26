import { Module } from '@nestjs/common';

import { KafkaConsumer } from './kafka.consumer';
import { KafkaProducer } from './kafka.producer';

@Module({
  providers: [KafkaConsumer, KafkaProducer],
})
export class KafkaModule {}
