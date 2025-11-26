import { Module } from '@nestjs/common';

import { WorkerModule } from './worker/worker.module';
import { KafkaModule } from './kafka/kafka.module';
import { ApiModule } from './api/api.module';

@Module({
  imports: [WorkerModule, ApiModule],
  providers: [],
})
export class AppModule {}
