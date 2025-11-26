import { IsNotEmpty, IsString } from 'class-validator';

export class OrderDto {
  @IsString()
  @IsNotEmpty()
  orderId: string;
}
export class CreateOrderDto extends OrderDto {
  @IsString()
  @IsNotEmpty()
  restaurantId: string;
}
