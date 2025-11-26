import { Injectable } from '@nestjs/common';

import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import {
  OrderPlaceKafkaEvent,
  OrderPlacedKafkaPayload,
} from '@rba_service/types';
import { PaymentService } from './payment.service';
@Injectable()
export class PaymentConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: PaymentService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'payment-payment-service',
      {
        topics: [OrderPlaceKafkaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          console.log('[PAYMENT CONSUMER]', topic, payload);
          switch (topic) {
            case OrderPlaceKafkaEvent: {
              const order: OrderPlacedKafkaPayload = { ...payload };
              await this.service.orderPlaced(order);
            }
          }
        },
      },
    );
  }
}
