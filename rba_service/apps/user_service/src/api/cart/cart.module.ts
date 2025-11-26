import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { Payment } from '@rba_service/payment';
import { Restaurant } from '@rba_service/restaurant';
@Module({
  controllers: [CartController],
  providers: [CartService, Restaurant, Payment],
})
export class CartModule {}
