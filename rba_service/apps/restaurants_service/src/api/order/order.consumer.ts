import { Injectable } from '@nestjs/common';

import {
  OrderPlacedKafkaPayload,
  OrderPlaceKafkaEvent,
} from '@rba_service/types';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { OrderService } from './order.service';
import { CreateOrderDto } from './order.dto';

@Injectable()
export class OrdersConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: OrderService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'restaurant-order-service',
      {
        topics: [OrderPlaceKafkaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');

          switch (topic) {
            case OrderPlaceKafkaEvent: {
              const order: OrderPlacedKafkaPayload = { ...payload };
              await this.service.createOrder(order);
            }
          }
        },
      },
    );
  }
}
