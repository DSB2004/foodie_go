import { Module } from '@nestjs/common';
import { ApiModule } from './api/api.module';

import { KafkaModule } from './kafka/kafka.module';
import { InternalModule } from './internal/internal.module';

@Module({
  imports: [ApiModule, KafkaModule, InternalModule],
})
export class AppModule {}
