import { Module } from '@nestjs/common';
import { EmailModule } from './email/email.module';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    BullModule.forRoot({
      connection: {
        url: process.env.REDIS_URL,
      },
    }),
    EmailModule,
  ],
})
export class WorkerModule {}
