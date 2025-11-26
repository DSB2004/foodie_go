import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { KafkaModule } from 'src/kafka/kafka.module';
import { OrdersConsumer } from './order.consumer';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { Order } from '@rba_service/order';
import { Restaurant } from '@rba_service/restaurant';
import { User } from '@rba_service/user';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { Payment } from '@rba_service/payment';
@Module({
  imports: [KafkaModule],
  providers: [
    OrdersService,
    Payment,
    OrdersConsumer,
    KafkaProducer,
    KafkaConsumer,
    Order,
    Restaurant,
    User,
  ],
  controllers: [OrdersController],
})
export class OrdersModule {}
