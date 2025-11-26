"use server";

import { ProfileAPI } from "@/api/profile.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export interface IPROPS {
  name: string;
  description?: string;
  cuisines: string[];
  foodTypes: string[];
  keywords: string[];
  address: string;
  lat: string;
  lon: string;
  landmark?: string;
  postalCode: string;
  city: string;
  state: string;
  phoneNo: string;
  website?: string;
  alternativePhoneNo?: string;
}

export async function createAccount(data: IPROPS) {
  try {
    const { getToken, orgId } = await auth();
    const token = await getToken();
    if (!token || !orgId) redirect("/auth/sign-in");
    const response = await ProfileAPI.post("/", data, {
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
