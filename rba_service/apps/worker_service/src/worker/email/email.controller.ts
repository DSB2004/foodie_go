import { Controller, Post, Body, Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { GrpcMethod } from '@nestjs/microservices';
import { EMAIL_QUEUE, type EMAIL_TYPE } from 'src/app.types';
import { InjectQueue } from '@nestjs/bullmq';
import { EmailRequest } from '@rba_service/protos';

@Controller()
export class EmailController {
  constructor(@InjectQueue(EMAIL_QUEUE) private queue: Queue) {}

  @GrpcMethod('WorkerService', 'SendMail')
  async handleEmail({ email, subject, content, text }: EmailRequest) {
    const res = await this.queue.add('email.send', {
      email,
      content,
      subject,
      text,
    });
    // console.log(res);
    return { message: 'added to queue', success: true };
  }

  @GrpcMethod('WorkerService', 'SayHello')
  async sayHello(): Promise<{ message: string }> {
    return { message: 'Hello from WorkerService!' };
  }
}
