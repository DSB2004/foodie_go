"use server";

import { ProfileAPI } from "@/api/profile.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export interface IPROPS {
  name?: string;
  description?: string;
  cuisine?: string;
  foodType?: string;
  phoneNo?: string;
  website?: string;
  alternativePhoneNo?: string;
}

export async function updateAccount(data: IPROPS) {
  try {
    const { getToken, orgId } = await auth();
    const token = await getToken();
    if (!token || !orgId) redirect("/auth/sign-in");
    const response = await ProfileAPI.patch(`/${orgId}`, data, {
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
