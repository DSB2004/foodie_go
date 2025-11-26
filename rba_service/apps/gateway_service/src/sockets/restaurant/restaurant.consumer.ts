import { Injectable, OnModuleInit } from '@nestjs/common';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import {
  OrderPlaceKafkaEvent,
  OrderPlacedKafkaPayload,
  RestaurantVerifyKafKaEvent,
} from '@rba_service/types';
import { RestaurantService } from './restaurant.service';
@Injectable()
export class RestaurantConsumer implements OnModuleInit {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: RestaurantService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'restaurant-gateway-service',
      {
        topics: [OrderPlaceKafkaEvent, RestaurantVerifyKafKaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          console.log(
            '[RESTAURANT]',
            topic,
            JSON.parse(message.value?.toString() || '{}'),
          );
          switch (topic) {
            case OrderPlaceKafkaEvent: {
              const payload = JSON.parse(
                message?.value?.toString() || '{}',
              ) as OrderPlacedKafkaPayload;
              await this.service.orderPlaced(payload);
              break;
            }
            case RestaurantVerifyKafKaEvent: {
              const payload = JSON.parse(
                message?.value?.toString() || '{}',
              ) as any;
              await this.service.orderVerified(payload);
            }
          }
        },
      },
    );
  }
}
