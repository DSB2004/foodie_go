// src/test/test.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { RestaurantService } from '../restaurant/restaurant.service';
import { OrderPlacedKafkaPayload } from '@rba_service/types';

@Controller('restaurant')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Post('send-order')
  async sendTestOrder(@Body() payload: any) {
    return this.restaurantService.orderPlaced(payload);
  }
}
