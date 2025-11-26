import { Injectable, OnModuleInit } from '@nestjs/common';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import {
  OrderDeliveredKafkaEvent,
  OrderPickedKafkaEvent,
  OrderReadyKafkaEvent,
  DriverAcceptedKafkaEvent,
  RestaurantRejectKafKaEvent,
  RestaurantAccepetKafkaEvent,
  UserVerifyKafkaEvent,
  PaymentVerifiedKafkaEvent,
  PaymentInitializedKafkaEvent,
} from '@rba_service/types';
import { UserService } from './user.service';
@Injectable()
export class UserConsumer implements OnModuleInit {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly service: UserService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'user-gateway-service',
      {
        topics: [
          OrderReadyKafkaEvent,
          OrderPickedKafkaEvent,
          OrderDeliveredKafkaEvent,
          DriverAcceptedKafkaEvent,
          RestaurantAccepetKafkaEvent,
          PaymentInitializedKafkaEvent,
          PaymentVerifiedKafkaEvent,
          RestaurantRejectKafKaEvent,
          UserVerifyKafkaEvent,
        ],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          const payload = JSON.parse(message?.value?.toString() || '{}');
          console.log(
            '[USER]',
            topic,
            JSON.parse(message.value?.toString() || '{}'),
          );
          switch (topic) {
            case OrderReadyKafkaEvent:
              await this.service.orderReady(payload);
              break;
            case OrderDeliveredKafkaEvent:
              await this.service.orderDelivered(payload);
              break;
            case OrderPickedKafkaEvent:
              await this.service.orderPicked(payload);
              break;
            case DriverAcceptedKafkaEvent:
              await this.service.driverAccepted(payload);
              break;

            case RestaurantAccepetKafkaEvent:
              await this.service.restaurantAccepted(payload);
              break;
            case RestaurantRejectKafKaEvent:
              await this.service.restaurantRejected(payload);
              break;
            case UserVerifyKafkaEvent:
              await this.service.orderVerified(payload);
              break;
            case PaymentVerifiedKafkaEvent:
              await this.service.paymentVerified(payload);
              break;
          }
        },
      },
    );
  }
}
