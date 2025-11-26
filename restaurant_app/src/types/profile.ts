import { Organization as Org, User } from "@clerk/nextjs/server";
import { PaginatedResponse } from "./common";

export interface Restaurant {
  id: string;
  orgId: string;
  slug: string;
  name: string;
  previewImg: string;
  description: string | null;
  cuisines: string[];
  foodTypes: string[];
  keywords: string[];
  phoneNo: string | null;
  website: string | null;
  alternativePhoneNo: string | null;
  isActive: boolean;
  isDisabled: boolean;
  BankName: string | null;
  IFSC_code: string | null;
  account_number: string | null;
  address: {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    address: string;
    restaurantId: string;
    postalCode: string;
    city: string;
    state: string;
    lat: string;
    long: string;
    country: string;
  } | null;
}

export interface GetRestaurantResponse {
  restaurant: Restaurant;

  message: string;
  accountExist: boolean;
  bankDetailsExist: boolean;
}

export interface CreateOrganisationResponse {
  status: number;
  message: string;
  data: {
    adminEmail: string;
    password: string;
    organizationId: string;
  };
}
