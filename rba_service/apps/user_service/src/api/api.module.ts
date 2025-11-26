import { Module, RequestMethod } from '@nestjs/common';
import { ProfileModule } from './profile/profile.module';
import { OrderModule } from './order/order.module';
import { AddressModule } from './address/address.module';
import { NestModule } from '@nestjs/common';
import { MiddlewareConsumer } from '@nestjs/common';
import { JwtMiddleware } from '../middleware/jwt/jwt.middleware';
import { VerifyMiddleware } from '../middleware/verify/verify.middleware';
import { LoggerMiddleware } from '../middleware/logger/logger.middleware';
import { PaymentModule } from './payment/payment.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { CartModule } from './cart/cart.module';
@Module({
  imports: [
    OrderModule,
    ProfileModule,
    AddressModule,
    RestaurantModule,
    PaymentModule,
    CartModule,
  ],
})
export class ApiModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware, JwtMiddleware)
      .exclude({ path: '/restaurants/*', method: RequestMethod.GET })
      .forRoutes('*');
  }
}
