import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from '@clerk/express';
import { NotFoundException } from '@nestjs/common';
import {
  RestaurantRegisteredKafkaEvent,
  RestaurantDisableKafkaEvent,
} from '@rba_service/types';
import { CreateOrganisationDTO } from './organisation.dto';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { db } from 'src/lib/prisma';
import { clerk } from 'src/lib/clerk';
@Injectable()
export class OrganisationService {
  constructor(private readonly producer: KafkaProducer) {}
  async createOrganisation(data: CreateOrganisationDTO) {
    const { orgName, adminEmail, adminName } = data;

    const password = Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(
        (b) =>
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'[
            b % 72
          ],
      )
      .join('');
    const slug = orgName.toLowerCase().replace(/\s+/g, '-');

    const check = await db.restaurant.findUnique({
      where: { slug },
    });

    if (check) {
      throw new BadRequestException({
        message: 'Organisation with this name already exist',
      });
    }

    const existingUsers = await clerk.users.getUserList({
      emailAddress: [adminEmail],
    });

    if (existingUsers.totalCount > 0) {
      throw new BadRequestException({
        message: 'Admin email already in use',
      });
    }

    const response = await db.$transaction(async (instance) => {
      const userResponse = await clerk.users.createUser({
        emailAddress: [adminEmail],
        firstName: adminName,
        password,
      });

      const response = await clerk.organizations.createOrganization({
        name: orgName,
        slug: orgName.toLowerCase().replace(/\s+/g, '-'),
        createdBy: userResponse.id,
      });

      await instance.restaurant.create({
        data: {
          orgId: response.id,
          name: response.name,
          slug: response.slug,
        },
      });
      // create restaurant profile in restaurant service KAFKA EVENT
      await this.producer.produce(RestaurantRegisteredKafkaEvent, [
        {
          orgId: response.id,
          name: response.name,
          slug: response.slug,
          adminId: userResponse.id,
          adminName,
          adminEmail,
        },
      ]);
      return response;
    });
    return {
      status: 200,
      message: 'Organisation created successfully',
      data: {
        adminEmail,
        password,
        organizationId: response.id,
      },
    };
  }

  async disableOrganisation({ orgId }: { orgId: string }) {
    const check = await db.restaurant.findUnique({
      where: { orgId },
    });

    if (!check) {
      throw new BadRequestException({
        message: "Organisation doesn't exist",
      });
    }
    await db.restaurant.update({
      where: {
        orgId,
      },
      data: {
        isDisabled: !check.isDisabled,
      },
    });
    await this.producer.produce(RestaurantDisableKafkaEvent, [
      {
        id: orgId,
      },
    ]);
    return {
      message: 'Organisations status changed successfully',
      orgId,
    };
  }

  async listOrganisations({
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
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { slug: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      db.restaurant.findMany({
        where,
        skip: offset,
        take: Number(limit),
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          orgId: true,
          name: true,
          slug: true,
          isDisabled: true,
        },
      }),
      db.restaurant.count({ where }),
    ]);
    const totalPage = Math.ceil(total / limit);
    return {
      message: 'Organisations fetched successfully',
      page,
      limit,
      prev: page > 1 ? page - 1 : null,
      next: page < totalPage ? page + 1 : null,
      total,
      totalPage,
      organisations: data,
    };
  }
}
