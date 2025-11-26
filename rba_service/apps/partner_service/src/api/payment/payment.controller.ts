import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { type AuthRequest } from '@rba_service/types';
import { PaymentDto } from './payment.dto';

@Controller('payment')
export class PaymentController {
  constructor(private readonly service: PaymentService) {}

  @Post('/:id/verify')
  async handleManualVerification(
    @Param() id: string,
    @Req() req: AuthRequest,
    @Body() body: PaymentDto,
  ) {
    const { authId } = req.user;
    const partnerId = await this.service.getUserId(authId);

    return await this.service.manualVerification({
      partnerId,
      requestId: id,
      amountPaid: body.amountPaid,
    });
  }

  @Get('/:id')
  async handleGetPayment(@Param() id: string) {
    return await this.service.getOrderDetails({ orderId: id });
  }
}
