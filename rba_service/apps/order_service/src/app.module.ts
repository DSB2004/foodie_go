import { Module } from '@nestjs/common';
import { ApiModule } from './api/api.module';
import { KafkaModule } from './kafka/kafka.module';
import { UtilModule } from './util/util.module';
import { InternalModule } from './internal/internal.module';


@Module({
  imports: [ApiModule, KafkaModule, UtilModule, InternalModule],
})
export class AppModule {}



