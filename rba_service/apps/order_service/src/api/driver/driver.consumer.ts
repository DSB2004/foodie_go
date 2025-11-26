import { Injectable } from '@nestjs/common';

import {
  OrderCreatedKafkaEvent,
  DriverAcceptedKafkaEvent,
  DriverRejectedKafkaEvent,
  DriverCancelKafkaEvent,
} from '@rba_service/types';
import { db } from 'src/lib/prisma';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { DriverService } from './driver.service';
import { redis } from 'src/lib/redis';
import { AcceptOrderDto, OrderReqeustDto } from './driver.dto';

@Injectable()
export class OrdersConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: DriverService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'partner-driver-service',
      {
        topics: [
          DriverAcceptedKafkaEvent,
          DriverRejectedKafkaEvent,
          DriverCancelKafkaEvent,
          OrderCreatedKafkaEvent,
        ],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          if (payload.partnerId) {
            await redis.del(
              `driver-request:${payload.orderId}:${payload.partnerId}`,
            );
          }

          if (topic === DriverAcceptedKafkaEvent) {
            const data: AcceptOrderDto = { ...payload };
            await this.service.assignDriver(data);
          } else if (
            topic === DriverRejectedKafkaEvent ||
            topic === OrderCreatedKafkaEvent ||
            topic === DriverCancelKafkaEvent
          ) {
            const data: OrderReqeustDto = { ...payload };
            await this.service.requestDriver(data);
          }
        },
      },
    );
  }
}
