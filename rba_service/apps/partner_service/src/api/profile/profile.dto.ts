import { IsString, IsNotEmpty, IsNumber, Length } from 'class-validator';
import { IntersectionType } from '@nestjs/mapped-types';
export class ProfileDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  dob: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsNumber()
  postalCode: number;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsString()
  country: string;

  @IsString()
  vehicleType: string;
  @IsString()
  description: string;
  @IsString()
  @Length(4, 12)
  vehicleNumber: string;
}
