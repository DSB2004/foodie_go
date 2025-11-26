import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Patch,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { NameDto } from './profile.dto';
import { type AuthRequest } from '@rba_service/types';
@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get('/')
  async getProfile(@Req() req: AuthRequest) {
    return await this.profileService.getProfile(req.user);
  }
  @Post()
  async createProfile(@Body() body: NameDto, @Req() req: AuthRequest) {
    return await this.profileService.createProfile({
      name: body.name,
      user: req.user,
      phoneNo: body.phoneNo,
    });
  }

  @Patch()
  async updateProfile(@Body() body: NameDto, @Req() req: AuthRequest) {
    return await this.profileService.updateProfile({
      name: body.name,
      user: req.user,
      phoneNo: body.phoneNo,
    });
  }
}
