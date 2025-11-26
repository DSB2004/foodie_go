import { Module } from '@nestjs/common';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { DishModule } from './dish/dish.module';

@Module({
  imports: [RestaurantsModule, DishModule]
})
export class ApiModule {}
