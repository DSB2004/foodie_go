"use server";
import { ListUsersResponse } from "@/types/user";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { UsersAPI } from "@/api/users.api";
export async function listUsers(searchParams: any) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");
  try {
    const res = await UsersAPI.get("/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: searchParams,
    });

    const data = res.data as ListUsersResponse;

    return {
      success: true,
      data,
      message: "Listed existing restaurants",
    };
  } catch (err: any) {
    return {
      success: false,
      message: "Failed request",
    };
  }
}
