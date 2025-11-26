import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ProfileModule } from './profile/profile.module';

import { OrdersModule } from './orders/orders.module';
import { LoggerMiddleware } from 'src/middleware/logger/logger.middleware';
import { JwtMiddleware } from 'src/middleware/jwt/jwt.middleware';
import { VerifyMiddleware } from 'src/middleware/verify/verify.middleware';
import { PaymentModule } from './payment/payment.module';
import { AllocateModule } from './allocate/allocate.module';
@Module({
  imports: [ProfileModule, AllocateModule, OrdersModule, PaymentModule],
})
export class ApiModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware, JwtMiddleware).forRoutes('*');
  }
}
