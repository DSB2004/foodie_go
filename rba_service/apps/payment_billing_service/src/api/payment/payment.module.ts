import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { KafkaModule } from 'src/kafka/kafka.module';
import { PaymentController } from './payment.controller';
import { PaymentConsumer } from './payment.consumer';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { KafkaProducer } from 'src/kafka/kafka..producer';
import { PaymentUtil } from './util';
import { Payment } from './payment';
import { Restaurant } from '@rba_service/restaurant';
import { User } from '@rba_service/user';
@Module({
  providers: [
    Restaurant,
    User,
    KafkaConsumer,
    KafkaProducer,
    PaymentService,
    PaymentUtil,
    Payment,
    PaymentConsumer,
  ],
  controllers: [PaymentController],
})
export class PaymentModule {}
