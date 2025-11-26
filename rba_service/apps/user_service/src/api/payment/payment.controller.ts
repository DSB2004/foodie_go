import {
  Controller,
  Body,
  Req,
  Post,
  InternalServerErrorException,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
import { GetBillDto, PaymentOrderDto } from './payment.dto';
import { type AuthRequest } from '@rba_service/types';
import { OrderCreationStatus } from '@rba_service/protos';
@Controller('payment')
export class PaymentController {
  constructor(private readonly service: PaymentService) {}

  @Post('/bill')
  async handleGetBillingOrder(
    @Body() body: GetBillDto,
    @Req() req: AuthRequest,
  ) {
    const { authId } = req.user;
    const userId = await this.service.getUserId(authId);
    const products = body.products.map((ele) => {
      return { productId: ele.id, ...ele };
    });
    // @ts-ignore
    const res = await this.service.getBill({
      userId,
      products,
      restaurantId: body.restaurantId,
      tip: body.tip,
      promocodeId: body.promocodeId,
    });

    if (!res.bill) {
      throw new InternalServerErrorException({ message: res.message });
    }

    return res;
  }

  @Post('/payment-order')
  async handlePaymentOrderCreation(@Body() body: PaymentOrderDto) {
    const res = await this.service.createPaymentOrder(body);
    if (res.status === OrderCreationStatus.FAILED) {
      throw new InternalServerErrorException({ message: res.message });
    }
    return res;
  }
}
