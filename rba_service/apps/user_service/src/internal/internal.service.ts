import { Injectable } from '@nestjs/common';
import { db } from 'src/lib/prisma';
import { GrpcMethod } from '@nestjs/microservices';
import { UserResponse } from '@rba_service/protos';
@Injectable()
export class InternalService {
  async getUserDetails({
    id,
    addressId,
  }: {
    id: string;
    addressId: string;
  }): Promise<UserResponse> {
    const user = await db.user.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        name: true,
        phone: true,
        ongoingOrder: true,
        alternativePhoneNo: {
          select: {
            phone: true,
          },
        },
        profileImg: true,
        addresses: {
          where: {
            id: addressId,
          },
          select: {
            id: false,
            label: true,
            landmark: true,
            lat: true,
            lon: true,
            state: true,
            city: true,
            country: true,
            address: true,
            postalCode: true,
          },
        },
      },
    });
    if (!user || !user.addresses || user.addresses.length == 0) {
      return { message: 'User details not found', user: undefined };
    }

    return {
      user: {
        ...user,
        profileImg: user.profileImg || undefined,
        altPhone: user.alternativePhoneNo,
        address: {
          ...user.addresses[0],
          landmark: user.addresses[0].landmark || undefined,
        },
      },
      message: 'User Details found',
    };
  }
}
