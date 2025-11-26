"use server";

import { auth } from "@clerk/nextjs/server";
import { PartnerAPI } from "@/api/partner.api";

import { redirect } from "next/navigation";

export interface IPROPS {
  partnerId: string;
}

const disabledPartner = async ({ partnerId }: IPROPS) => {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/sign-in");

  try {
    await PartnerAPI.patch(`/${partnerId}/disable`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      partnerId,
      message: "Partner disabled successfully",
      success: true,
    };
  } catch (err: any) {
    return {
      message: err.response.data.message || "Failed to disable partner",
      success: false,
    };
  }
};

export { disabledPartner };
