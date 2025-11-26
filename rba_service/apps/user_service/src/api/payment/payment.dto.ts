import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsInt,
  IsEnum,
  ValidateNested,
  IsDecimal,
} from 'class-validator';
import { Type } from 'class-transformer';

class ProductDto {
  @IsString()
  id: string;

  @IsInt()
  quantity: number;
}

export class GetBillDto {
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  products: ProductDto[];

  @IsDecimal()
  tip: number;

  @IsString()
  @IsNotEmpty()
  promocodeId: string;

  @IsString()
  @IsNotEmpty()
  restaurantId: string;
}

export class PaymentOrderDto {
  @IsString()
  @IsNotEmpty()
  requestId: string;
}
