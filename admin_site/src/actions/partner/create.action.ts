"use server";

import { auth } from "@clerk/nextjs/server";
import { PartnerAPI } from "@/api/partner.api";

import { CreatePartnerResponse } from "@/types/partner";
import { redirect } from "next/navigation";

export interface IPROPS {
  phone: string;
  email: string;
  name: string;
}

const createPartner = async (body: IPROPS) => {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/sign-in");

  try {
    const res = await PartnerAPI.post("/", body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = res.data as CreatePartnerResponse;

    return { data, message: data.message, success: true };
  } catch (err: any) {
    return {
      message: err.response.data.message || "Failed to create restaurant",
      success: false,
    };
  }
};

export { createPartner };
