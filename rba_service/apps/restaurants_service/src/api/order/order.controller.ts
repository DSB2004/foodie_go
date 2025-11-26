import { Controller, Post, Get, Param, Req, Query } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly service: OrderService) {}
  @Post('/:id/accept')
  async handleOrderAccept(@Param('id') id: string) {
    return await this.service.acceptOrder(id);
  }

  @Post('/:id/cancel')
  async handleOrderCancel(@Param('id') id: string) {
    return await this.service.rejectOrder(id);
  }

  @Post('/:id/ready')
  async handleReadyOrder(@Param('id') id: string) {
    return await this.service.readyOrder(id);
  }

  @Get('/')
  async handleList(
    @Req() req,
    @Query()
    { page, limit }: { page?: string; limit?: string; search?: string },
  ) {
    const res = await this.service.listOrders({
      page: Number(page),
      limit: Number(limit),
      user: req.user,
    });
    console.log(res);
    return res;
  }

  @Get('/:id')
  async handleGet(@Req() req, @Param('id') id: string) {
    const res = await this.service.getOrderById({
      orderId: id,
      user: req.user,
    });
    console.log(res);
    return res;
  }
}
