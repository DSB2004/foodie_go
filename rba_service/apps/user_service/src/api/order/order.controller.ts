import {
  Body,
  Controller,
  ForbiddenException,
  Param,
  Post,
  Get,
  Req,
} from '@nestjs/common';
import { OrderDto } from './order.dto';
import { OrderService } from './order.service';
import { AuthRequest, type UserToken } from '@rba_service/types';

@Controller('order')
export class OrderController {
  constructor(private readonly service: OrderService) {}

  @Post('/')
  async handlePlaceOrder(@Body() body: OrderDto, @Req() req: UserToken) {
    const authId = req.user?.authId;
    await this.service.placeOrder({ ...body, authId });
  }

  @Post('/cancel')
  async handleCancelOrder(body: { orderId: string }) {
    await this.service.cancelOrder({ ...body });
  }

  @Get('/:id')
  async handleGetOrder(@Param() params: { id: string }) {
    return this.service.getOrder({ orderId: params.id });
  }

  @Get('/')
  async handleGetOrders(@Req() req: UserToken) {
    return this.service.getOrders({ authId: req.user.authId });
  }
}
