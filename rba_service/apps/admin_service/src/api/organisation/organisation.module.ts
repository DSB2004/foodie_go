import { Module } from '@nestjs/common';
import { OrganisationController } from './organisation.controller';
import { OrganisationService } from './organisation.service';
import { KafkaProducer } from 'src/kafka/kafka.producer';

@Module({
  controllers: [OrganisationController],
  providers: [OrganisationService, KafkaProducer],
})
export class OrganisationModule {}
