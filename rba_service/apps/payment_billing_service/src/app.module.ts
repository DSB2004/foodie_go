import { Module } from '@nestjs/common';

import { ApiModule } from './api/api.module';
import { KafkaModule } from './kafka/kafka.module';
@Module({
  imports: [ApiModule, KafkaModule],
})
export class AppModule {}
