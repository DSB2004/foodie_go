import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Req,
  Get,
  Query,
} from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import {
  ActivateRestaurantDto,
  BankDetailsDto,
  CreateRestaurantDto,
} from './restaurant.dto';
import { type RestaurantAuthRequest, Role } from '@rba_service/types';

@Controller('restaurant')
// @UseGuards(RolesGuard)
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Post('/')
  // @Roles(Role.RESTAURANT)
  async handleCreateAccount(
    @Body() data: CreateRestaurantDto,
    @Req() req: RestaurantAuthRequest,
  ) {
    return await this.restaurantService.createAccount({
      data,
      user: req.user,
    });
  }

  @Get('/:id')
  async handleGetRestaurant(
    @Req() req: RestaurantAuthRequest,
    @Param('id') id: string,
  ) {
    console.log('[GET RESTAURANT] called');
    return await this.restaurantService.getAccount({ user: req.user, id });
  }

  @Patch('/:id/activation')
  // @Roles(Role.RESTAURANT)
  async handleActivation(
    @Req() req: RestaurantAuthRequest,
    @Body() data: ActivateRestaurantDto,
    @Param('id') id: string,
  ) {
    return await this.restaurantService.toggleActive({
      user: req.user,
      id,
      data,
    });
  }

  @Patch('/:id/bank-details')
  // @Roles(Role.RESTAURANT)
  async handleBankDetails(
    @Req() req: RestaurantAuthRequest,
    @Body() body: BankDetailsDto,
  ) {
    return await this.restaurantService.bankDetails(req.user, body);
  }
}
