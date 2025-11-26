import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { Order } from '@rba_service/order';
import { OrdersConsumer } from './order.consumer';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
@Module({
  controllers: [OrderController],
  providers: [
    OrderService,
    KafkaProducer,
    KafkaConsumer,
    OrdersConsumer,
    Order,
  ],
})
export class OrderModule {}
