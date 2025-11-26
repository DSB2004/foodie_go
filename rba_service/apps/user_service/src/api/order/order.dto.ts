import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsInt,
  IsEnum,
  ValidateNested,
  IsDecimal,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PaymentMethod, SpiceLevel } from '@rba_service/types';

class ExtraInfoDto {
  @IsOptional()
  @IsBoolean()
  addCutlery?: boolean;

  @IsOptional()
  @IsString()
  note?: string;

  @IsEnum(SpiceLevel)
  spiceLevel: SpiceLevel;

  @IsOptional()
  @IsString()
  allergies?: string;

  @IsOptional()
  @IsString()
  dietPreferences?: string;

  @IsOptional()
  @IsString()
  saucePreferences?: string;

  @IsOptional()
  @IsString()
  extraToppings?: string;

  @IsOptional()
  @IsString()
  removeIngredients?: string;

  @IsOptional()
  @IsBoolean()
  contactlessDelivery?: boolean;

  @IsOptional()
  @IsString()
  deliveryInstructions?: string;

  @IsOptional()
  @IsBoolean()
  ecoFriendlyPackaging?: boolean;

  @IsOptional()
  @IsBoolean()
  separatePackaging?: boolean;

  @IsOptional()
  @IsString()
  occasionNote?: string;
}

export class OrderDto {
  @IsString()
  @IsNotEmpty()
  addressId: string;

  @IsString()
  @IsNotEmpty()
  restaurantId: string;

  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod;

  @IsNumber()
  tip: number;
}

export class CreateOrderDto extends OrderDto {
  @IsString()
  @IsNotEmpty()
  authId: string;
}

class ProductDto {
  @IsString()
  id: string;

  @IsInt()
  quantity: number;
}
