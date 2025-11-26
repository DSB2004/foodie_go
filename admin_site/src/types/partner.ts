import { Organization as Org, User } from "@clerk/nextjs/server";
import { PaginatedResponse } from "./common";

export interface Partner {
  email: string;
  name: string;
  phone: string;
  id: string;
  clerkId: string;
  isDisabled: boolean;
}
export interface ListPartnersResponse extends PaginatedResponse {
  partners: Partner[];
  message: string;
}

export interface CreatePartnerResponse {
  status: number;
  message: string;
  data: {
    email: string;
    password: string;
    partnerId: string;
  };
}
