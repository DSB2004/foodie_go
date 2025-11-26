import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,

  IsString,
} from 'class-validator';

export class PromocodeCreateDto {
  @IsString()
  @IsNotEmpty()
  forId: string;

  @IsString()
  @IsNotEmpty()
  code: string;

  @IsBoolean()
  singleUse: boolean;

  @IsString()
  @IsNotEmpty()
  label: string;

  @IsString()
  @IsNotEmpty()
  discountType: string;

  @IsNumber()
  discountValue: number;

  @IsNumber()
  minOrderValue: number;

  @IsNumber()
  maxDiscount: number;

  @IsString()
  @IsNotEmpty()
  forType: string;
}

export class PromocodeUpdateDto extends PromocodeCreateDto {
  @IsString()
  @IsNotEmpty()
  id: string;
}

export class PromocodeDeleteDto {
  @IsString()
  @IsNotEmpty()
  id: string;
}
