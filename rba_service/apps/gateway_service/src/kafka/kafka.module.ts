import { Module, Global } from '@nestjs/common';

import { KafkaConsumer } from './kafka.consumer';

@Global()
@Module({
  providers: [KafkaConsumer],
  exports: [KafkaConsumer],
})
export class KafkaModule {}
