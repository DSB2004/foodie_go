"use server";

import { MenuAPI } from "@/api/menu.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export interface IPROPS {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  foodType?: string;
  dishId: string;
  previewUrl?: string;
}

export async function updateDish(data: IPROPS) {
  try {
    const { getToken, orgId } = await auth();
    const token = await getToken();
    if (!token || !orgId) redirect("/auth/sign-in");
    const response = await MenuAPI.patch(`/${data.dishId}`, data, {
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
