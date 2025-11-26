import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePartnerDTO } from './partner.dto';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { clerk } from 'src/lib/clerk';
import { db } from 'src/lib/prisma';
import {
  DriverRegisteredKafkaEvent,
  DriverDisabledKafkaEvent,
} from '@rba_service/types';

@Injectable()
export class PartnerService {
  constructor(private readonly producer: KafkaProducer) {}
  async createPartner({ email, name, phone }: CreatePartnerDTO) {
    const password = Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(
        (b) =>
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'[
            b % 72
          ],
      )
      .join('');

    const check = await db.partner.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
    });

    if (check) {
      throw new BadRequestException({
        message: 'Partner already exist',
      });
    }

    const existingUsers =
      (
        await clerk.users.getUserList({
          emailAddress: [email],
        })
      ).totalCount !== 0;

    if (existingUsers) {
      throw new BadRequestException({
        message: 'Partner already in use',
      });
    }

    const response = await db.$transaction(async (instance) => {
      const partnerResponse = await clerk.users.createUser({
        emailAddress: [email],
        firstName: name,
        password,
      });

      await instance.partner.create({
        data: {
          clerkId: partnerResponse.id,
          name,
          email,
          phone,
        },
      });

      await this.producer.produce(DriverRegisteredKafkaEvent, [
        {
          name,
          clerkId: partnerResponse.id,
          email,
          phone,
        },
      ]);

      return partnerResponse;
    });

    return {
      status: 200,
      message: 'Partner created successfully',
      data: {
        email,
        password,
        partnerId: response.id,
      },
    };
  }

  async listPartners({
    page = 1,
    limit = 10,
    search,
  }: {
    page?: number;
    limit?: number;
    search?: string;
  }) {
    const offset = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [{ name: { contains: search, mode: 'insensitive' } }];
    }

    const [data, total] = await Promise.all([
      db.partner.findMany({
        where,
        skip: offset,
        take: Number(limit),
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          clerkId: true,
          name: true,
          email: true,
          phone: true,
          isDisabled: true,
        },
      }),
      db.partner.count({ where }),
    ]);
    const totalPage = Math.ceil(total / limit);
    return {
      message: 'Partners fetched successfully',
      page,
      limit,
      prev: page > 1 ? page - 1 : null,
      next: page < totalPage ? page + 1 : null,
      total,
      totalPage,
      partners: data,
    };
  }
  async disablePartner({ partnerId }: { partnerId: string }) {
    const check = await db.partner.findUnique({
      where: { id: partnerId },
    });

    if (!check) {
      throw new BadRequestException({
        message: "Partner doesn't exist",
      });
    }
    await db.partner.update({
      where: {
        id: partnerId,
      },
      data: {
        isDisabled: !check.isDisabled,
      },
    });
    await this.producer.produce(DriverDisabledKafkaEvent, [
      {
        id: check.clerkId,
      },
    ]);
    return {
      message: 'Partner status changed successfully',
      partnerId,
    };
  }
}
