import { Module } from '@nestjs/common';
import { OrganisationModule } from './organisation/organisation.module';
import { PartnerModule } from './partner/partner.module';

@Module({
  imports: [OrganisationModule, PartnerModule]
})
export class ApiModule {}
