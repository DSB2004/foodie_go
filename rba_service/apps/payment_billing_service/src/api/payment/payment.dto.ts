import {
  IsString,
  IsNotEmpty,
  ValidateNested,
  IsInt,
  IsDecimal,
  IsEnum,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PaymentMethod } from 'src/lib/prisma';
class ProductDto {
  @IsString()
  id: string;

  @IsInt()
  quantity: number;
}

export class OrderPlacedDto {
  @IsString()
  @IsNotEmpty()
  requestId: string;

  @IsString()
  @IsNotEmpty()
  restaurantId: string;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  promocodeId: string;

  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  products: ProductDto[];

  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod;

  @IsNumber()
  tip: number;

  @IsString()
  addressId: string;
}

export class OrderCreatedDto extends OrderPlacedDto {
  @IsString()
  id: string;
}
