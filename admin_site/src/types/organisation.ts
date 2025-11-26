import { Organization as Org, User } from "@clerk/nextjs/server";
import { PaginatedResponse } from "./common";

export interface Organisation {
  id: string;
  orgId: string;
  slug: string;
  name: string;
  isDisabled: boolean;
}
export interface ListOrganisationsResponse extends PaginatedResponse {
  organisations: Organisation[];
  message: string;
}

export interface OrganisationWithAdmin extends Org {
  admin: User | null;
}

export interface GetOrganisationResponse {
  organisation: OrganisationWithAdmin;
  message: string;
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
