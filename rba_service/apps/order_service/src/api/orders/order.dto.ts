import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsInt,
  IsEnum,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { SpiceLevel } from '@rba_service/types';

export class OrderDto {
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  products: ProductDto[];

  @IsString()
  @IsNotEmpty()
  restaurantId: string;

  @IsString()
  @IsNotEmpty()
  addressId: string;

  @IsString()
  @IsNotEmpty()
  requestId: string;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @ValidateNested()
  @Type(() => ExtraInfoDto)
  extraInfo: ExtraInfoDto;
}

class ProductDto {
  @IsString()
  id: string;

  @IsInt()
  quantity: number;
}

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
