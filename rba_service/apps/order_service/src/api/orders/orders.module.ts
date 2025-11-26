import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { Order } from '@rba_service/order';
import { OrdersConsumer } from './order.consumer';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
@Module({
  controllers: [OrdersController],
  providers: [
    Order,
    KafkaProducer,
    KafkaConsumer,
    OrdersConsumer,
    OrdersService,
  ],
})
export class OrdersModule {}
