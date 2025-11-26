import { Injectable, OnModuleInit } from '@nestjs/common';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import {
  DriverRegisteredKafkaEvent,
  DriverDisabledKafkaEvent,
} from '@rba_service/types';
import { ProfileService } from './profile.service';
@Injectable()
export class ProfileConsumer implements OnModuleInit {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: ProfileService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'partner-profile-service',
      { topics: [DriverRegisteredKafkaEvent, DriverDisabledKafkaEvent] },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          console.log('[PARTNER PROFILE CONSUMER]', topic, payload);
          switch (topic) {
            case DriverRegisteredKafkaEvent: {
              await this.service.init({ ...payload });
              break;
            }
            case DriverDisabledKafkaEvent: {
              await this.service.disable({ ...payload });
              break;
            }
          }
        },
      },
    );
  }
}
