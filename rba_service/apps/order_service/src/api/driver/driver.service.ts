import { Injectable, OnModuleInit } from '@nestjs/common';
import { redis } from 'src/lib/redis';
import { Driver } from './driver';
import { db } from 'src/lib/prisma';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import {
  DriverRejectedKafkaEvent,
  DriverRequestedKafkaEvent,
} from '@rba_service/types';
import { OrderStatus } from 'generated/client';
import { AcceptOrderDto, OrderReqeustDto } from './driver.dto';
@Injectable()
export class DriverService implements OnModuleInit {
  constructor(
    private readonly driver: Driver,
    private readonly producer: KafkaProducer,
  ) {}

  async onModuleInit() {
    await redis.config('SET', 'notify-keyspace-events', 'Ex');

    await redis.psubscribe('__keyevent@0__:expired');

    redis.on('pmessage', async (pattern, channel, message) => {
      console.log('[REDIS] Expired key:', message);

      if (message.startsWith('driver-request:')) {
        const [, orderId, partnerId] = message.split(':');

        console.log(`[AUTO-REJECT] Order ${orderId} by driver ${partnerId}`);

        await this.producer.produce(DriverRejectedKafkaEvent, [
          { orderId, partnerId },
        ]);
      }
    });
  }

  async requestDriver(data: OrderReqeustDto) {
    try {
      const check = await db.order.findUnique({
        where: {
          id: data.orderId,
        },
        select: {
          status: true,
          partnerId: true,
        },
      });

      if (!check) {
        console.warn('[ORDER DRIVER CONSUMER] Order details not found');
        return;
      }

      if (
        check.status == OrderStatus.CANCELLED_BY_RESTAURANT ||
        check.status === OrderStatus.USER_CANCELLED
      ) {
        console.warn('[ORDER DRIVER CONSUMER] Order has been cancelled');
        return;
      }

      if (check.partnerId !== null) {
        console.warn('[ORDER DRIVER CONSUMER] Order has been already assigned');
        return;
      }
      if (check.partnerId) {
        await db.order.update({
          where: {
            id: data.orderId,
          },
          data: {
            partnerId: null,
          },
        });
      }
      const driver = await this.driver.getNextDriver(data.orderId);
      await redis.setex(`driver-request:${data.orderId}:${driver}`, 15, '');

      const order = {
        partnerId: driver,
        ...data,
      };
      await this.producer.produce(DriverRequestedKafkaEvent, [order]);
    } catch (err) {
      console.error(
        '[ORDER DRIVER CONSUMER] Failed to assign driver' + err.message,
      );
      return;
    }
  }

  async assignDriver(data: AcceptOrderDto) {
    try {
      await db.order.update({
        where: {
          id: data.orderId,
        },
        data: {
          partnerId: data.partnerId,
        },
      });
      console.info(
        `[ORDER DRIVER CONSUMER] Order ${data.orderId} has been allocated to ${data.partnerId}`,
      );
    } catch (err) {
      console.info(
        `[ORDER DRIVER CONSUMER] Order ${data.orderId} has been allocated to ${data.partnerId}`,
      );
    }
  }
}
