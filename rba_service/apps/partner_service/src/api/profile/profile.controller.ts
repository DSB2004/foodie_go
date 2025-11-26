import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Req,
  UploadedFile,
  UseInterceptors,
  Put,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { type UserToken } from '@rba_service/types';

import { ProfileService } from './profile.service';
import { ProfileDto } from './profile.dto';
@Controller('profile')
export class ProfileController {
  constructor(private readonly service: ProfileService) {}
  @Post()
  async handleCreateProfile(@Body() body: ProfileDto, @Req() req: UserToken) {
    const user = req.user;
    return await this.service.upsertProfile(body, user);
  }

  @Get()
  async handleGetProfile(@Req() req: UserToken) {
    const user = req.user;
    return await this.service.getProfile(user);
  }
}
