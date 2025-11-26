import { Controller, Get, Req } from '@nestjs/common';
import { type RestaurantAuthRequest } from '@rba_service/types';
import { StatsService } from './stats.service';
@Controller('stats')
export class StatsController {
  constructor(private readonly service: StatsService) {}
  @Get('/')
  async handleStats(@Req() req: RestaurantAuthRequest) {
    return await this.service.stats({ user: req.user });
  }
}
