import {
  IsObject,
  IsString,
  IsLatitude,
  IsLongitude,
  IsNumber,
  IsOptional,
  IsUUID,
} from 'class-validator';

export class AddressDto {
  @IsString()
  label: string;

  @IsLatitude()
  lat: string;

  @IsLongitude()
  lon: string;

  @IsString()
  address: string;

  @IsString()
  @IsOptional()
  landmark?: string;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsString()
  postalCode: string;

  @IsString()
  country: string;
}

export class AddressIdDto {
  @IsUUID('4')
  addressId: string;
}

export class UpdateAddressDto extends AddressDto {
  @IsUUID('4')
  addressId: string;
}
