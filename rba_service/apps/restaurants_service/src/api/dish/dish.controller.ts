import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { DishService } from './dish.service';
import { AvailablityDto, CreateDishDto, UpdateDishDto } from './dish.dto';
import { RolesGuard } from 'src/roles/role.guard';
import { Roles } from 'src/roles/role.decorator';
import { Role } from '@rba_service/types';

@Controller('menu')
// @UseGuards(RolesGuard)
export class DishController {
  constructor(private readonly dishService: DishService) {}

  @Get('/')
  async handleListDish(
    @Req() req,
    @Query()
    { page, limit, search }: { page?: string; limit?: string; search?: string },
  ) {
    const res = await this.dishService.listDishes({
      page: Number(page),
      limit: Number(limit),
      search,
      user: req.user,
    });
    console.log(res);
    return res;
  }
  @Post('/')
  // @Roles(Role.RESTAURANT)
  create(@Body() createDishDto: CreateDishDto, @Req() req) {
    return this.dishService.create({ data: createDishDto, user: req.user });
  }

  @Patch('/:id/availability')
  // @Roles(Role.RESTAURANT)
  availability(@Req() req, @Body() body: AvailablityDto) {
    return this.dishService.availability({ user: req.user, data: body });
  }

  @Patch('/:id')
  // @Roles(Role.RESTAURANT)
  update(
    @Req() req,
    @Body() updateDishDto: UpdateDishDto,
    @Param('id') dishId: string,
  ) {
    return this.dishService.update({
      data: updateDishDto,
      user: req.user,
      dishId,
    });
  }

  @Delete('/:id')
  // @Roles(Role.RESTAURANT)
  remove(@Req() req, @Param('id') dishId: string) {
    return this.dishService.remove({ user: req.user, dishId });
  }
}
