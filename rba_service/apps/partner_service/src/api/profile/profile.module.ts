import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { ProfileConsumer } from './profile.consumer';
import { KafkaModule } from 'src/kafka/kafka.module';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';

@Module({
  imports: [KafkaModule],
  controllers: [ProfileController],
  providers: [KafkaConsumer, ProfileService, ProfileConsumer],
})
export class ProfileModule {}
