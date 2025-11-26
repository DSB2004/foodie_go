import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Patch,
  Param,
} from '@nestjs/common';
import { OrganisationService } from './organisation.service';
import { CreateOrganisationDTO } from './organisation.dto';
@Controller('organisation')
export class OrganisationController {
  constructor(private readonly organisationService: OrganisationService) {}
  @Post('/')
  async handleCreateOrganisation(@Body() body: CreateOrganisationDTO) {
    return await this.organisationService.createOrganisation(body);
  }

  @Get('/')
  async handleListOrganisations(
    @Query()
    { page, limit, search }: { page?: string; limit?: string; search?: string },
  ) {
    return await this.organisationService.listOrganisations({
      page: Number(page),
      limit: Number(limit),
      search,
    });
  }

  @Patch('/:id/disable')
  async handleDisableOrganisation(@Param('id') id: string) {
    return await this.organisationService.disableOrganisation({ orgId: id });
  }
}
