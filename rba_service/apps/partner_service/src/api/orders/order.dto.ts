import { IsString, IsNotEmpty, IsObject, IsNumber } from 'class-validator';

export class OrderDto {
  @IsString()
  @IsNotEmpty()
  requestId: string;
}
export class AcceptOrderDto {
  @IsString()
  @IsNotEmpty()
  orderId: string;

  @IsString()
  @IsNotEmpty()
  authId: string;
}

export class OtpDto {
  @IsString()
  @IsNotEmpty()
  otp: string;
}

export class ManualVerificationDto {
  @IsNumber()
  amountPaid: number;
}
