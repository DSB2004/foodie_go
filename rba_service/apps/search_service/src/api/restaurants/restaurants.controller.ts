import { Controller, Get, Param, Query } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly service: RestaurantsService) {}

  @Get('/')
  async handleSearch(
    @Query()
    query: any,
  ) {
    return await this.service.search(query);
  }

  @Get('/:id')
  async handleGet(@Param('id') id: string) {
    return await this.service.get(id);
  }
}
