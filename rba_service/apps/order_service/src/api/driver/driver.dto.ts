import { IsString, IsNotEmpty } from 'class-validator';

export class AcceptOrderDto {
  @IsString()
  @IsNotEmpty()
  orderId: string;

  @IsString()
  @IsNotEmpty()
  partnerId: string;
}

export class OrderReqeustDto {
  @IsString()
  @IsNotEmpty()
  orderId: string;
}
