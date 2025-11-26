import {
  IsString,
  IsOptional,
  IsEnum,
  IsUrl,
  IsBoolean,
  IsArray,
} from 'class-validator';

import { Cuisine, FoodType } from '../../../generated/client';

export class CreateRestaurantDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsEnum(Cuisine, { each: true })
  cuisines: Cuisine[];

  @IsArray()
  @IsEnum(FoodType, { each: true })
  foodTypes: FoodType[];

  @IsString()
  address: string;

  @IsString()
  lat: string;

  @IsString()
  lon: string;

  @IsString()
  @IsOptional()
  landmark?: string;

  @IsString()
  postalCode: string;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsString()
  phoneNo: string;

  @IsUrl()
  @IsOptional()
  website?: string;

  @IsString()
  @IsOptional()
  alternativePhoneNo?: string;

  @IsString()
  @IsOptional()
  previewImg?: string;

  @IsArray()
  @IsString({ each: true })
  keywords: string[];
}

export class ActivateRestaurantDto {
  @IsString()
  id: string;

  @IsBoolean()
  isActive: boolean;
}
export class BankDetailsDto {
  @IsString()
  accountNumber: string;

  @IsString()
  IFSC_code: string;

  @IsString()
  bankName: string;
}
