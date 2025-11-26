"use server";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { MenuAPI } from "@/api/menu.api";
import { ListDishesResponse } from "@/types/menu";

export async function listMenu(searchParams: any) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");
  try {
    const res = await MenuAPI.get("/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: searchParams,
    });

    const data = res.data as ListDishesResponse;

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
