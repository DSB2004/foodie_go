import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { CartService } from './cart.service';
import { type UserToken } from '@rba_service/types';
import { CheckoutDto, UpdateCartDto } from './cart.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly service: CartService) {}

  @Get('/')
  async handleGetCart(@Req() req: UserToken) {
    return await this.service.getCart({ user: req.user });
  }

  @Post('/')
  async handleCreateCart(@Req() req: UserToken, @Body() body: UpdateCartDto) {
    return await this.service.updateCart({
      user: req.user,
      cartItems: body.items,
    });
  }
  @Post('/checkout')
  async handleCheckout(@Req() req: UserToken, @Body() body: CheckoutDto) {
    return await this.service.checkout({ user: req.user, data: body });
  }
}
