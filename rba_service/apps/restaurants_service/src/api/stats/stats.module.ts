import { Module } from '@nestjs/common';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';
import { Payment } from '@rba_service/payment';

@Module({
  controllers: [StatsController],
  providers: [StatsService, Payment],
})
export class StatsModule {}
