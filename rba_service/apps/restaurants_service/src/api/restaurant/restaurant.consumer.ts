import { Injectable } from '@nestjs/common';

import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import {
  RestaurantRegisteredKafkaEvent,
  RestaurantDisableKafkaEvent,
} from '@rba_service/types';
import { RestaurantService } from './restaurant.service';

@Injectable()
export class RestaurantConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: RestaurantService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'restaurant-profile-consumer',
      {
        topics: [RestaurantRegisteredKafkaEvent, RestaurantDisableKafkaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');

          switch (topic) {
            case RestaurantRegisteredKafkaEvent: {
              const data: {
                orgId: string;
                name: string;
                slug: string;
                adminId: string;
                adminName: string;
                adminEmail: string;
              } = { ...payload };
              await this.service.initAccount(data);
            }
            case RestaurantDisableKafkaEvent: {
              const data: {
                id: string;
              } = { ...payload };
              await this.service.disable(data);
            }
          }
        },
      },
    );
  }
}
