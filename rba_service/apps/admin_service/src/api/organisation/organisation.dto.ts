import { IsEmail, IsString } from 'class-validator';

export class CreateOrganisationDTO {
  @IsString()
  orgName: string;
  @IsEmail()
  adminEmail: string;
  @IsString()
  adminName: string;
}
