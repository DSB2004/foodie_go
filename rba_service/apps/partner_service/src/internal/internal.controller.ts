import {
  BadRequestException,
  Controller,
  HttpException,
  Injectable,
} from '@nestjs/common';
import { Partner, PartnerRequest, PartnerResponse } from '@rba_service/protos';
import { db } from 'src/lib/prisma';
import { GrpcMethod } from '@nestjs/microservices';
@Controller()
export class InternalController {
  @GrpcMethod('PartnerService', 'GetPartner')
  async getPartnerDetails({ id }: PartnerRequest): Promise<PartnerResponse> {
    const partner = await db.partner.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
        vehicle: {
          select: {
            vehicleImage: true,
            vehicleNumber: true,
            vehicleType: true,
            description: true,
          },
        },
        name: true,
        phone: true,
        profileImage: true,
        dob: true,
      },
    });
    if (!partner || !partner.vehicle) {
      return { message: 'Partner details not found' };
    }

    return {
      partner: {
        ...partner,
        dob: partner.dob ?? '',
        profileImage: partner.profileImage || undefined,
        vehicle: {
          ...partner.vehicle,
          vehicleImage: partner.vehicle?.vehicleImage || undefined,
        },
      },
      message: 'Partner details found',
    };
  }
}
