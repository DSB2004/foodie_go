import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { db } from 'src/lib/prisma';
import { ProfileDto } from './profile.dto';
import { FileMetaData, FileType, DecodedTokenType } from '@rba_service/types';
@Injectable()
export class ProfileService {
  async getProfile(data: DecodedTokenType) {
    const user = await db.user.findUnique({
      where: { authId: data.authId },
      include: {
        addresses: true,
      },
    });
    if (!user) throw new NotFoundException({ message: 'User not found' });
    return { user, status: 200 };
  }
  async createProfile(data: ProfileDto) {
    const { name, user, phoneNo } = data;
    const { authId } = user;
    const userInfo = await db.user.findUnique({
      where: { authId: user.authId },
    });
    if (userInfo) {
      throw new BadRequestException({ message: 'User already exist' });
    }
    const profile = await db.user.create({
      data: {
        name,
        phone: String(phoneNo),
        authId,
        profileImg: `https://api.dicebear.com/9.x/dylan/svg?seed=${encodeURIComponent(phoneNo)}`,
      },
    });
    return { status: 200, message: 'User Profile Created', profile };
  }
  async updateProfile(data: ProfileDto) {
    const { name, user, phoneNo } = data;
    const { authId } = user;
    const profile = await db.user.update({
      where: {
        authId,
      },
      data: {
        name,
        phone: String(phoneNo),
      },
    });
    return { status: 200, message: 'User Profile Updated', profile };
  }
}
