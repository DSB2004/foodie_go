import { Injectable } from '@nestjs/common';
import { db, Status } from 'src/lib/prisma';
import {
  DriverRequestedKafkaPayload,
  DriverAcceptedKafkaEvent,
  DriverAcceptedKafkaPayload,
  PartnerStatus,
} from '@rba_service/types';
import { KafkaProducer } from 'src/kafka/kafka.producer';

@Injectable()
export class AllocateService {
  constructor(private readonly kafka: KafkaProducer) {}

  async assignedPartner(order: DriverRequestedKafkaPayload) {
    try {
      let existingOrder = await db.order.findUnique({
        where: { requestId: order.requestId },
      });

      if (!existingOrder) {
        console.warn(
          `[ALLOCATE PARTNER] No order found for requestId ${order.requestId} → creating new order record`,
        );
        existingOrder = await db.order.create({
          data: {
            requestId: order.requestId,
          },
        });
      }

      const partners = await db.partner.findMany({
        // where: { status: PartnerStatus.ACTIVE },
        select: { id: true, vehicle: true, phone: true },
      });

      if (partners.length === 0) {
        console.warn('[ALLOCATE PARTNER] No active partners → skipping');
        return;
      }

      const randomIndex = Math.floor(Math.random() * partners.length);
      const partner = partners[randomIndex];

      if (!partner.vehicle || !partner.phone) {
        console.warn(
          '[ALLOCATE PARTNER] Partner missing phone/vehicle → skipping',
        );
        return;
      }

      await db.$transaction(async (prisma) => {
        await prisma.partner.update({
          where: { id: partner.id },
          data: { status: PartnerStatus.ASSIGNED },
        });

        await prisma.order.update({
          where: { id: existingOrder.id },
          data: { partnerId: partner.id },
        });
      });

      const event: DriverAcceptedKafkaPayload = {
        requestId: order.requestId,
        partnerId: partner.id,
      };

      await this.kafka.produce(DriverAcceptedKafkaEvent, [event]);

      console.log(`Partner ${partner.id} assigned for ${order.requestId}`);
    } catch (err) {
      console.error('[ALLOCATE PARTNER] Error:', err);
      // DO NOT rethrow → prevents Kafka infinite retry loop
    }
  }
}
