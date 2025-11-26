import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { DishModule } from './dish/dish.module';
import { RestaurantModule } from './restaurant/restaurant.module';

import { LoggerMiddleware } from '../middleware/logger/logger.middleware';
import { JwtMiddleware } from '../middleware/jwt/jwt.middleware';
import { PromoModule } from './promo/promo.module';
import { OrderModule } from './order/order.module';
import { UsersModule } from './users/users.module';
import { StatsModule } from './stats/stats.module';

@Module({
  imports: [
    DishModule,
    RestaurantModule,
    // PromoModule,
    OrderModule,
    UsersModule,
    StatsModule,
  ],
})
export class ApiModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware, JwtMiddleware).forRoutes('*');
  }
}
