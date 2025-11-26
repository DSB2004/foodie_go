import { Injectable } from '@nestjs/common';
import { db } from 'src/lib/prisma';
import { ProfileDto } from './profile.dto';
import { UserDecodedToken, UserToken } from '@rba_service/types';
@Injectable()
export class ProfileService {
  async init({
    name,
    clerkId,
    email,
    phone,
  }: {
    name: string;
    clerkId: string;
    phone: string;
    email: string;
  }) {
    try {
      const partner = await db.partner.create({
        data: {
          name,
          email,
          phone,
          authId: clerkId,
        },
      });

      return partner;
    } catch (error) {
      console.error('[INIT PARTNER] ', error.message);
    }
  }
  async disable({ id }: { id: string }) {
    try {
      const partner = await db.partner.findUnique({
        where: {
          authId: id,
        },
      });
      if (!partner) {
        console.warn('[DISABLE PARTNER] Partner not found');
        return;
      }
      await db.partner.update({
        where: { authId: id },
        data: { isDisabled: !partner.isDisabled },
      });
      return partner;
    } catch (error) {
      console.error('[DISABLE PARTNER] ', error.message);
    }
  }

  async upsertProfile(data: ProfileDto, user: UserDecodedToken) {
    const {
      name,
      dob,
      address,
      city,
      state,
      postalCode,
      country,
      vehicleNumber,
      description,
      vehicleType,
    } = data;

    const { authId } = user;

    const partner = await db.$transaction(async (instance) => {
      // 1️⃣ Update base partner info
      const partner = await instance.partner.update({
        where: { authId },
        data: {
          name,
          dob,
        },
      });

      const partnerId = partner.id;

      // 2️⃣ Upsert Vehicle
      await instance.vehicle.upsert({
        where: {
          partnerId, // must be unique in Prisma schema
        },
        update: {
          vehicleNumber,
          vehicleType,
          description,
        },
        create: {
          partnerId,
          vehicleNumber,
          vehicleType,
          description,
        },
      });

      await instance.address.upsert({
        where: {
          partnerId,
        },
        update: {
          address,
          city,
          state,
          country,
          postalCode,
        },
        create: {
          partnerId,
          address,
          city,
          state,
          country,
          postalCode,
        },
      });

      return partner;
    });

    return {
      status: 200,
      message: 'Profile saved successfully',
      id: partner.id,
    };
  }

  async getProfile(user: UserDecodedToken) {
    const partner = await db.partner.findUnique({
      where: { authId: user.authId },
      select: {
        id: true,
        name: true,
        email: true,
        profileImage: true,
        dob: true,
        phone: true,
        createdAt: true,
        address: {
          select: {
            address: true,
            city: true,
            state: true,
            postalCode: true,
            country: true,
          },
        },
        vehicle: {
          select: {
            vehicleImage: true,
            vehicleNumber: true,
            vehicleType: true,
            description: true,
          },
        },
      },
    });
    return { message: 'Partner Info Found', status: 200, partner };
  }
}
