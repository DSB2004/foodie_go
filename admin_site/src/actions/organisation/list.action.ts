"use server";
import { OrganisationAPI } from "@/api/organisation.api";
import { auth } from "@clerk/nextjs/server";
import { ListOrganisationsResponse } from "@/types/organisation";
import { redirect } from "next/navigation";
export async function listOrganisations(searchParams: any) {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/signin");
  try {
    const res = await OrganisationAPI.get("/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: searchParams,
    });

    const data = res.data as ListOrganisationsResponse;

    return {
      success: true,
      data,
      message: "Listed existing restaurants",
    };
  } catch (err: any) {
    return {
      success: false,
      message: "Failed request",
    };
  }
}
