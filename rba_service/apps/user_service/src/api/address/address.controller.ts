import {
  Controller,
  Get,
  Body,
  Delete,
  Req,
  Post,
  Patch,
  Param,
} from '@nestjs/common';
import { AddressService } from './address.service';
import { AddressDto, UpdateAddressDto } from './address.dto';
import { type AuthRequest } from '@rba_service/types';

@Controller('address')
export class AddressController {
  constructor(private readonly service: AddressService) {}
  @Post()
  async addAddress(@Body() body: AddressDto, @Req() req: AuthRequest) {
    return this.service.addAddress({
      user: req.user,
      data: body,
    });
  }
  @Patch()
  async updateAddress(@Body() body: UpdateAddressDto, @Req() req: AuthRequest) {
    return this.service.updateAddress({
      user: req.user,
      address: body,
    });
  }
  @Get()
  async getAddresses(@Req() req: AuthRequest) {
    return this.service.getAddress({ user: req.user });
  }
  @Delete(':id')
  async deleteAddress(@Req() req, @Param('id') id: string) {
    return this.service.deleteAddress({
      user: req.user,
      addressId: id,
    });
  }
}
