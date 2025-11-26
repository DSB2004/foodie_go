import {
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { PromoService } from './promo.service';
import {
  PromocodeCreateDto,
  PromocodeDeleteDto,
  PromocodeUpdateDto,
} from './promo.dto';
@Controller('promo')
export class PromoController {
  constructor(private readonly service: PromoService) {}
  @Get()
  async handleGetPromocode(
    @Query() query: { restaurantId: string; userId?: string },
  ) {
    return this.service.getPromocode(query);
  }
  // @Post()
  // create(@Body() body: PromocodeCreateDto) {
  //   return this.service.createPromocode(body);
  // }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: PromocodeUpdateDto) {
    return this.service.updatePromocode({ ...body });
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.deletePromocode({ id });
  }
}
