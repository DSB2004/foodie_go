import { Injectable } from '@nestjs/common';

import {
  DriverRequestedKafkaEvent,
  DriverRequestedKafkaPayload,
} from '@rba_service/types';

import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { AllocateService } from './allocate.service';

@Injectable()
export class AllocateConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: AllocateService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'partner-allocate-service',
      {
        topics: [DriverRequestedKafkaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          console.log(topic, payload);
          switch (topic) {
            case DriverRequestedKafkaEvent: {
              const order: DriverRequestedKafkaPayload = { ...payload };
              await this.service.assignedPartner(order);
            }
          }
        },
      },
    );
  }
}
