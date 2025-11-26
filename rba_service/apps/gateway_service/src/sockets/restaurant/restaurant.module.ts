import { Module } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { SocketGateway } from '../socket.gateway';
import { Order } from '@rba_service/order';
import { Restaurant } from '@rba_service/restaurant';
import { RestaurantConsumer } from './restaurant.consumer';
import { RestaurantController } from './restaurant.controller';
import { Partner } from '@rba_service/partner';
@Module({
  controllers: [RestaurantController],
  providers: [
    Order,
    Partner,
    Restaurant,
    SocketGateway,
    RestaurantConsumer,
    RestaurantService,
  ],
})
export class RestaurantModule {}
