import { db } from 'src/lib/prisma';
import {
  OrderPickedKafkaEvent,
  OrderDeliveredKafkaEvent,
  OrderReadyKafkaEvent,
  OrderFinishedKafkaEvent,
  RestaurantAccepetKafkaEvent,
  RestaurantRejectKafKaEvent,
} from '@rba_service/types';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { StatusService } from './status.service';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';

@Injectable()
export class OrdersConsumer implements OnModuleInit {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly orderService: StatusService,
  ) {}
  async onModuleInit() {
    await this.consumer.consume(
      'partner-service',
      {
        topics: [
          OrderPickedKafkaEvent,
          OrderDeliveredKafkaEvent,
          OrderReadyKafkaEvent,
          OrderFinishedKafkaEvent,
          RestaurantAccepetKafkaEvent,
          RestaurantRejectKafKaEvent,
        ],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          if (topic === OrderPickedKafkaEvent) {
            await this.orderService.handleOrderPicked({
              orderId: payload.orderId,
            });
          } else if (topic === OrderDeliveredKafkaEvent) {
            await this.orderService.handleOrderDelivered({
              orderId: payload.orderId,
            });
          } else if (topic === OrderReadyKafkaEvent) {
            await this.orderService.handleOrderReady({
              orderId: payload.orderId,
            });
          } else if (topic === OrderFinishedKafkaEvent) {
            await this.orderService.handleOrderFinished({
              orderId: payload.orderId,
            });
          } else if (topic === RestaurantAccepetKafkaEvent) {
            await this.orderService.handleRestaurantAccepted({
              orderId: payload.orderId,
            });
          } else if (topic === RestaurantRejectKafKaEvent) {
            await this.orderService.handleRestaurantCancelled({
              orderId: payload.orderId,
            });
          }
        },
      },
    );
  }
}
