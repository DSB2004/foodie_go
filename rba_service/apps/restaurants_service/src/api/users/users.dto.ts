import { IsBoolean, IsEmail, IsEnum, IsString } from 'class-validator';

export class CreateUserDTO {
  @IsString()
  name: string;
  @IsEmail()
  email: string;
  @IsString()
  password: string;
  @IsEnum(['org:admin', 'org:manager', 'org:staff'])
  role: 'org:admin' | 'org:manager' | 'org:staff';
}

export class UpdateUserDTO {
  @IsString()
  name: string;
  @IsEnum(['org:admin', 'org:manager', 'org:staff'])
  role: 'org:admin' | 'org:manager' | 'org:staff';
}
export class SuspendUserDTO {
  @IsBoolean()
  isSuspended: boolean;
}
