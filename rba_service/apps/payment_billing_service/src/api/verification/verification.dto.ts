import { IsString, IsNotEmpty } from 'class-validator';

export class ManualVerificationDto {
  @IsString()
  @IsNotEmpty()
  requestId: string;

  @IsString()
  @IsNotEmpty()
  partnerId: string;
}
