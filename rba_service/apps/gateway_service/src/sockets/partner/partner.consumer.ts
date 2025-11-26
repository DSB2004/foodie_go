import { Injectable, OnModuleInit } from '@nestjs/common';
import { PartnerService } from './partner.service';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import {
  DriverAcceptedKafkaEvent,
  DriverAcceptedKafkaPayload,
  OrderReadyKafkaEvent,
  OrderReadyKafkaPayload,
} from '@rba_service/types';
@Injectable()
export class PartnerConsumer implements OnModuleInit {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: PartnerService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'partner-gateway-service',
      {
        topics: [DriverAcceptedKafkaEvent, OrderReadyKafkaEvent],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          console.log(
            '[PARTNER]',
            topic,
            JSON.parse(message.value?.toString() || '{}'),
          );
          switch (topic) {
            case DriverAcceptedKafkaEvent: {
              const payload = JSON.parse(
                message?.value?.toString() || '{}',
              ) as DriverAcceptedKafkaPayload;
              await this.service.driverAccepted(payload);
              break;
            }
            case OrderReadyKafkaEvent: {
              const payload = JSON.parse(
                message?.value?.toString() || '{}',
              ) as OrderReadyKafkaPayload;
              await this.service.orderReady(payload);
              break;
            }
          }
        },
      },
    );
  }
}
