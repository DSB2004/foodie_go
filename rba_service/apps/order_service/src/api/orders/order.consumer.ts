import { Injectable } from '@nestjs/common';

import {
  OrderPlaceKafkaEvent,
  RestaurantAccepetKafkaEvent,
  RestaurantRejectKafKaEvent,
  OrderReadyKafkaEvent,
  OrderPickedKafkaEvent,
  OrderDeliveredKafkaEvent,
  RestaurantAcceptedKafkaPayload,
  RestaurantRejectedKafkaPayload,
  OrderPlacedKafkaPayload,
  OrderDeliveredKafkaPayload,
  OrderReadyKafkaPayload,
  OrderPickedKafkaPayload,
  DriverAcceptedKafkaEvent,
  DriverAcceptedKafkaPayload,
  RestaurantVerifyKafKaEvent,
  UserVerifyKafkaEvent,
  PaymentInitializedKafkaEvent,
  PaymentInitializedKafkaPayload,
} from '@rba_service/types';

import { KafkaConsumer } from 'src/kafka/kafka.consumer';
import { OrdersService } from './orders.service';

@Injectable()
export class OrdersConsumer {
  constructor(
    private readonly consumer: KafkaConsumer,
    private readonly orderService: OrdersService,
  ) {}

  async onModuleInit() {
    await this.consumer.consume(
      'order-service',
      {
        topics: [
          OrderPlaceKafkaEvent,
          RestaurantRejectKafKaEvent,
          RestaurantAccepetKafkaEvent,
          OrderDeliveredKafkaEvent,
          OrderReadyKafkaEvent,
          OrderPickedKafkaEvent,
          DriverAcceptedKafkaEvent,
          RestaurantVerifyKafKaEvent,
          UserVerifyKafkaEvent,
          PaymentInitializedKafkaEvent,
        ],
      },
      {
        eachMessage: async ({ topic, partition, message }) => {
          console.log(topic, JSON.parse(message.value?.toString() || '{}'));
          if (topic === OrderPlaceKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as OrderPlacedKafkaPayload;
            await this.orderService.createOrder(payload);
          } else if (topic === RestaurantAccepetKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as RestaurantAcceptedKafkaPayload;
            await this.orderService.acceptedOrder(payload);
          } else if (topic === RestaurantRejectKafKaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as RestaurantRejectedKafkaPayload;
            await this.orderService.rejectedOrder(payload);
          } else if (topic === OrderReadyKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as OrderReadyKafkaPayload;
            await this.orderService.orderReady(payload);
          } else if (topic === OrderDeliveredKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as OrderDeliveredKafkaPayload;
            await this.orderService.orderDelivered(payload);
          } else if (topic === OrderPickedKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as OrderPickedKafkaPayload;
            await this.orderService.orderPicked(payload);
          } else if (topic === DriverAcceptedKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as DriverAcceptedKafkaPayload;
            await this.orderService.assignDriver(payload);
          } else if (topic === RestaurantVerifyKafKaEvent) {
            const payload = JSON.parse(message?.value?.toString() || '{}') as {
              requestId: string;
            };
            await this.orderService.verifyRestaurantOrder(payload);
          } else if (topic === UserVerifyKafkaEvent) {
            const payload = JSON.parse(message?.value?.toString() || '{}') as {
              requestId: string;
            };
            await this.orderService.verifyUserOrder(payload);
          } else if (topic === PaymentInitializedKafkaEvent) {
            const payload = JSON.parse(
              message?.value?.toString() || '{}',
            ) as PaymentInitializedKafkaPayload;
            await this.orderService.paymentInitialzed(payload);
          }
        },
      },
    );
  }
}
