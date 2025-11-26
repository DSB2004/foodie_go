import { Module } from '@nestjs/common';
import { DishService } from './dish.service';
import { DishController } from './dish.controller';
import { Image } from '@rba_service/image';
import { ElasticModule } from 'src/elastic/elastic.module';
@Module({
  imports: [ElasticModule],
  controllers: [DishController],
  providers: [DishService, Image],
})
export class DishModule {}
