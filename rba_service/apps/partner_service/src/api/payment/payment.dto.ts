import { IsDecimal, IsNotEmpty, IsString } from 'class-validator';

export class PaymentDto {
  @IsString()
  @IsNotEmpty()
  requestId: string;
  @IsDecimal()
  amountPaid: number;
}

export class OrderDto {
  @IsString()
  @IsNotEmpty()
  restaurantId: string;
}
