import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import nodemailer from 'nodemailer';
import { EMAIL_QUEUE, EMAIL_LOG_PREFIX, EMAIL_TYPE } from 'src/app.types';
import { ConfigService } from '@nestjs/config';
@Processor(EMAIL_QUEUE)
export class EmailWorker extends WorkerHost {
  private transporter: any;
  constructor(private config: ConfigService) {
    super();
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: this.config.get<string>('EMAIL_USER'),
        pass: this.config.get<string>('EMAIL_PASSWORD'),
      },
    });
  }

  async process(
    job: Job<EMAIL_TYPE, { success: boolean }, string>,
  ): Promise<any> {
    console.log(EMAIL_LOG_PREFIX, 'Processing');
    await this.transporter.verify().catch((err) => {
      console.error('SMTP connection failed', err);
    });
    const { email, subject, content, text } = job.data;
    try {
      const info = await this.transporter.sendMail({
        from: `"Foodie Go Team" <${this.config.get<string>('EMAIL_USER')}>`,
        to: email,
        subject: subject,
        text: text,
        html: content,
      });
      console.error(EMAIL_LOG_PREFIX, 'Email sent successfully');
      return { success: true };
    } catch (err) {
      console.error(EMAIL_LOG_PREFIX, 'Error while sending mail', err);
      return { success: false };
    }
  }

  @OnWorkerEvent('ready')
  onReady() {
    console.log(EMAIL_LOG_PREFIX, 'process ready');
  }

  @OnWorkerEvent('completed')
  onCompleted() {
    console.log(EMAIL_LOG_PREFIX, 'process over');
  }
}
