import {
  Controller,
  Post,
  UseGuards,
  ForbiddenException,
  Get,
  Param,
} from '@nestjs/common';
import { PartnerVerifiedGuard } from 'src/guard/partner-verified-guard/partner-verified-guard.guard';
import { ManualVerificationDto, OrderDto, OtpDto } from './order.dto';
import { OrdersService } from './orders.service';
import { Body, Req } from '@nestjs/common';
import { type UserToken } from '@rba_service/types';

@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}
  // @Post('/accepted')
  // async handleAcceptOrder(@Body() body: OrderDto, @Req() req: UserToken) {
  //   const authId = req.user?.authId;
  //   if (!authId) throw new ForbiddenException('JWT Failed to authenticate');
  //   return await this.service.acceptedOrder({ ...body, authId });
  // }

  @Post('/:id/restaurant/verify')
  async handleRestaurantVerify(@Body() body: OtpDto, @Param('id') id: string) {
    return await this.service.verifyRestaurant({ otp: body.otp, id });
  }

  @Post('/:id/user/verify')
  async handleUserVerify(@Body() body: OtpDto, @Param('id') id: string) {
    return await this.service.verifyUser({ otp: body.otp, id });
  }

  @Post('/pickedup')
  async handlePickeup(@Body() body: OrderDto) {
    return await this.service.pickedup(body);
  }

  @Post('/delivered')
  async handleDelivered(@Body() body: OrderDto, @Req() req: UserToken) {
    return await this.service.delivered(body, req.user);
  }

  @Post('/:id/payment/verify')
  async handlePaymentVerification(
    @Param('id') id: string,
    @Body() body: ManualVerificationDto,
    @Req() req: UserToken,
  ) {
    return await this.service.manualPaymentVerfication({
      requestId: id,
      data: body,
      user: req.user,
    });
  }

  @Get('/')
  async handleGetOrders(@Req() req: UserToken) {
    return await this.service.getOrders(req.user);
  }
  @Get('/:id')
  async handleGetOrder(@Req() req: UserToken, @Param('id') id: string) {
    return await this.service.getOrder(req.user, id);
  }
}
