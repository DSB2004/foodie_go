import {
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsUUID,
  IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Cuisine, FoodType, Category } from '../../../generated/client/index';

export class CreateDishDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @Type(() => Number)
  price: number;

  @IsEnum(Category)
  category: Category;

  @IsEnum(FoodType)
  foodType: FoodType;

  @IsString()
  @IsOptional()
  previewImg?: string;
}

export class UpdateDishDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @Type(() => Number)
  price: number;

  @IsEnum(Category)
  category: Category;

  @IsEnum(FoodType)
  foodType: FoodType;

  @IsString()
  @IsOptional()
  previewImg: string;
}
export class AvailablityDto {
  @IsUUID()
  dishId: string;

  @IsBoolean()
  isAvailable: boolean;
}

export interface DishDTO {
  restaurantId: string;
  name: string;
  description?: string;
  price: number;
  cuisine: Cuisine;
  category: Category;
  foodType: FoodType;
  isAvailable?: boolean;
  id: string;
}
