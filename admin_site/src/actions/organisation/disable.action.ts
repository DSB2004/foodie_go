"use server";

import { auth } from "@clerk/nextjs/server";
import { OrganisationAPI } from "@/api/organisation.api";

import { redirect } from "next/navigation";

export interface IPROPS {
  orgId: string;
}

const disabledOrganisation = async ({ orgId }: IPROPS) => {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/sign-in");

  try {
    await OrganisationAPI.patch(`/${orgId}/disable`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      orgId,
      message: "Organisation disabled successfully",
      success: true,
    };
  } catch (err: any) {
    return {
      message: err.response.data.message || "Failed to disable organisation",
      success: false,
    };
  }
};

export { disabledOrganisation };
