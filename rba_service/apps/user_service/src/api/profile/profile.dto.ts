import {
  IsNumber,
  IsObject,
  IsString,
} from 'class-validator';
import { type UserDecodedToken } from '@rba_service/types';

export class NameDto {
  @IsString()
  name: string;
  @IsNumber()
  phoneNo: number;
}
export class ProfileDto {
  @IsString()
  name: string;
  @IsObject()
  user: UserDecodedToken;
  @IsNumber()
  phoneNo: number;
}
