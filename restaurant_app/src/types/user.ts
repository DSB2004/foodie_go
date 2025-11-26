import { PaginatedResponse } from "./common";

export interface User {
  id: string;
  orgId: string;
  role: "org:manager" | "org:staff" | "org:admin";
  name: string;
  email: string;
  isSuspended: boolean;
}
export interface ListUsersResponse extends PaginatedResponse {
  users: User[];
  message: string;
}
