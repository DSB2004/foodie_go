import { Injectable } from '@nestjs/common';

import { OrderPlaceKafkaEvent } from '@rba_service/types';
import { db, Status } from 'src/lib/prisma';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { OrdersService } from './orders.service';
import { OrderDto } from './order.dto';

@Injectable()
export class OrdersConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: OrdersService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'partner-order-service',
      {
        topics: [OrderPlaceKafkaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          console.log(
            '[PARTNER ORDER]',
            topic,
            JSON.parse(message.value?.toString() || '{}'),
          );
          switch (topic) {
            case OrderPlaceKafkaEvent: {
              const order: OrderDto = { ...payload };
              await this.service.createOrder(order);
            }
          }
        },
      },
    );
  }
}
