// restaurant.controller.ts
import { Controller, Get, Param, Query, UseFilters } from '@nestjs/common';
import { RpcExceptionFilter } from 'src/rpc-exception.filter'; // ← create this (see below)
import { Restaurant, RestaurantService } from './restaurant.service';

@Controller('restaurants')
@UseFilters(RpcExceptionFilter) // ✅ handle gRPC errors as HTTP 4xx/5xx
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Get('/explore')
  async findAll(
    @Query('cuisine') cuisine?: string,
    @Query('lat') lat?: string,
    @Query('lon') lon?: string,
    @Query('foodType') foodType?: string,
  ): Promise<Restaurant> {
    return this.restaurantService.getRestaurant(cuisine, foodType, lat, lon);
  }

  @Get(':id')
  async findOneById(@Param('id') id: string) {
    return this.restaurantService.getOneRestaurant(id);
  }
}
