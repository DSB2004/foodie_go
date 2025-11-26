"use server";
import { PartnerAPI } from "@/api/partner.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ListPartnersResponse } from "@/types/partner";
export async function listPartners(searchParams: any) {
  const { getToken } = await auth();
  const token = await getToken();
  if (!token) redirect("/auth/signin");
  try {
    const res = await PartnerAPI.get("/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: searchParams,
    });

    const data = res.data as ListPartnersResponse;

    return {
      success: true,
      data,
      message: "Listed existing partners",
    };
  } catch (err: any) {
    return {
      success: false,
      message: "Failed request",
    };
  }
}
