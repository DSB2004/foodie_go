import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailWorker } from './email.worker';
import { BullModule } from '@nestjs/bullmq';
import { EMAIL_QUEUE } from 'src/app.types';
import { EmailController } from './email.controller';
@Module({
  imports: [
    BullModule.registerQueue({
      name: EMAIL_QUEUE,
    }),
  ],
  controllers: [EmailController],

  providers: [EmailWorker, EmailService],
})
export class EmailModule {}
