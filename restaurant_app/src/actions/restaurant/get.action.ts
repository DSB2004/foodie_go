"use server";
import { ProfileAPI } from "@/api/profile.api";
import { GetRestaurantResponse } from "@/types/profile";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export const getRestaurantDetails = async () => {
  try {
    const { getToken, orgId } = await auth();
    const token = await getToken();
    if (!token || !orgId) redirect("/auth/sign-in");
    const res = await ProfileAPI.get(`/${orgId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return {
      data: res.data as GetRestaurantResponse,
      success: true,
      message: res.data.message,
    };
  } catch (err) {
    return { success: false, message: "Internal Server Error" };
  }
};
