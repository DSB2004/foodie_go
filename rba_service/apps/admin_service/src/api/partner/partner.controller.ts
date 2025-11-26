import {
  Controller,
  Post,
  Get,
  Query,
  Patch,
  Body,
  Param,
} from '@nestjs/common';

import { PartnerService } from './partner.service';
import { CreatePartnerDTO } from './partner.dto';
@Controller('partner')
export class PartnerController {
  constructor(private readonly service: PartnerService) {}

  @Post('/')
  async handleCreatePartner(@Body() body: CreatePartnerDTO) {
    return await this.service.createPartner(body);
  }

  @Get('/')
  async handleListPartners(
    @Query()
    { page, limit, search }: { page?: string; limit?: string; search?: string },
  ) {
    return await this.service.listPartners({
      page: Number(page),
      limit: Number(limit),
      search,
    });
  }

  @Patch('/:id/disable')
  async handleDisablePartner(@Param('id') id: string) {
    return await this.service.disablePartner({ partnerId: id });
  }
}
