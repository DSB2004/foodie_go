import { Module } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { RestaurantController } from './restaurant.controller';
import { ElasticModule } from 'src/elastic/elastic.module';
import { Image } from '@rba_service/image';
import { RestaurantConsumer } from './restaurant.consumer';
import { KafkaConsumer } from 'src/kafka/kafka.consumer';
@Module({
  imports: [ElasticModule],
  controllers: [RestaurantController],
  providers: [RestaurantService, Image, RestaurantConsumer, KafkaConsumer],
})
export class RestaurantModule {}
