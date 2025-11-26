import { Module } from '@nestjs/common';
import { InternalController } from './internal.controller';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { KafkaModule } from 'src/kafka/kafka.module';
@Module({
  imports: [KafkaModule],
  providers: [KafkaConsumer],
  controllers: [InternalController],
})
export class InternalModule {}
