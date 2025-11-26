"use server";

import { UsersAPI } from "@/api/users.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export interface IPROPS {
  userId: string;
}

export async function deleteUser(data: IPROPS) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");

  try {
    const response = await UsersAPI.delete(`/${data.userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return {
      success: true,
      ...response.data,
    };
  } catch (err: any) {
    return {
      success: false,
      message:
        err.response.data?.message ||
        err.response.data?.error ||
        `Request failed with status ${err.response.status}`,
    };
  }
}
