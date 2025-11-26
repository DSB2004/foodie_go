import { Module } from '@nestjs/common';
import { AppController } from './app.controller';

import { InternalModule } from './internal/internal.module';
import { ElasticModule } from './elastic/elastic.module';
import { ApiModule } from './api/api.module';
import { KafkaModule } from './kafka/kafka.module';

@Module({
  imports: [InternalModule, ElasticModule, ApiModule, KafkaModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
