import {
  IsArray,
  IsDecimal,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CartItemDto {
  @IsString()
  @IsNotEmpty()
  dishId: string;

  @IsInt()
  @Min(0)
  quantity: number;
}

export class UpdateCartDto {
  @IsArray()
  @IsNotEmpty()
  items: CartItemDto[];
}

export class CheckoutDto {
  @IsString()
  @IsOptional()
  promocodeId: string;

  @IsString()
  addressId: string;

  @IsNumber()
  tip: number;
}
