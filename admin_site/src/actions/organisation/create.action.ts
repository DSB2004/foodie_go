"use server";

import { auth } from "@clerk/nextjs/server";
import { OrganisationAPI } from "@/api/organisation.api";

import { CreateOrganisationResponse } from "@/types/organisation";
import { redirect } from "next/navigation";

export interface IPROPS {
  orgName: string;
  adminEmail: string;
  adminName: string;
}

const createOrganisations = async (body: IPROPS) => {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/sign-in");

  try {
    const res = await OrganisationAPI.post("/", body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = res.data as CreateOrganisationResponse;

    return { data, message: data.message, success: true };
  } catch (err: any) {
    return {
      message: err.response.data.message || "Failed to create restaurant",
      success: false,
    };
  }
};

export { createOrganisations };
