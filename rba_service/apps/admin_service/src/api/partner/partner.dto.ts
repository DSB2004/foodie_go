import { IsEmail, IsPhoneNumber, IsString } from 'class-validator';

export class CreatePartnerDTO {
  @IsString()
  name: string;
  @IsEmail()
  email: string;
  @IsPhoneNumber('IN')
  phone: string;
}
