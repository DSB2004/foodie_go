"use server";

import { UsersAPI } from "@/api/users.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export interface IPROPS {
  name: string;
  userId: string;
}

export async function updateUser(data: IPROPS) {
  try {
    const { getToken, orgId } = await auth();
    const token = await getToken();
    if (!token || !orgId) redirect("/auth/sign-in");
    const response = await UsersAPI.patch(`/${data.userId}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return {
      success: true,
      ...response.data,
    };
  } catch (err: any) {
    console.log(err);
    return {
      success: false,
      message:
        err.response.data?.message ||
        err.response.data?.error ||
        `Request failed with status ${err.response.status}`,
    };
  }
}
