import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/lib/prisma';
import { AddressDto, AddressIdDto, UpdateAddressDto } from './address.dto';
import { DecodedTokenType } from '@rba_service/types';
@Injectable()
export class AddressService {
  async addAddress({
    data,
    user,
  }: {
    data: AddressDto;
    user: DecodedTokenType;
  }) {
    const {
      label,
      lat,
      lon,
      landmark,
      postalCode,
      address,
      city,
      state,
      country,
    } = data;
    const { authId } = user;
    const profile = await db.user.findUnique({ where: { authId } });
    if (!profile) {
      throw new NotFoundException({ message: 'User not found' });
    }

    const result = await db.address.create({
      data: {
        userId: profile.id,
        label,
        lat,
        lon,
        landmark,
        postalCode: postalCode.toString(),
        address,
        city,
        state,
        country,
      },
    });

    return { stataus: 201, message: 'Address added', address: result };
  }
  async getAddress({ user }: { user: DecodedTokenType }) {
    const profile = await db.user.findUnique({
      where: { authId: user.authId },
    });
    if (!profile) throw new NotFoundException({ message: 'User not found' });

    const addresses = await db.address.findMany({
      where: { userId: profile.id },
    });
    return { addresses, message: 'Addresses related to user' };
  }

  async updateAddress({
    address,
    user,
  }: {
    address: UpdateAddressDto;
    user: DecodedTokenType;
  }) {
    const check = await db.address.findUnique({
      where: { id: address.addressId },
    });
    if (!check) throw new NotFoundException({ message: 'Address not found' });
    const { addressId, ...data } = address;
    const add = await db.address.update({
      where: { id: address.addressId },
      data,
    });
    return { address: add, message: 'Addresses updated' };
  }

  async deleteAddress({
    user,
    addressId,
  }: {
    user: DecodedTokenType;
    addressId: string;
  }) {
    const profile = await db.user.findUnique({
      where: { authId: user.authId },
    });
    if (!profile) throw new NotFoundException({ message: 'User not found' });

    await db.address.delete({
      where: { id: addressId, userId: profile.id },
    });
    return { message: 'Addresses Deleted' };
  }
}
