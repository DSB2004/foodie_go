import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { KafkaModule } from 'src/kafka/kafka.module';
import { Order } from '@rba_service/order';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { Restaurant } from '@rba_service/restaurant';
import { Partner } from '@rba_service/partner';
import { Payment } from '@rba_service/payment';
@Module({
  imports: [KafkaModule],
  providers: [
    OrderService,
    Restaurant,
    Partner,
    KafkaProducer,
    KafkaConsumer,
    Payment,
    Order,
  ],
  controllers: [OrderController],
})
export class OrderModule {}
