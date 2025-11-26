import { Module } from '@nestjs/common';
import { AllocateConsumer } from './allocate.consumer';
import { AllocateService } from './allocate.service';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { KafkaProducer } from 'src/kafka/kafka.producer';

@Module({
  providers: [KafkaConsumer, KafkaProducer, AllocateConsumer, AllocateService],
})
export class AllocateModule {}
