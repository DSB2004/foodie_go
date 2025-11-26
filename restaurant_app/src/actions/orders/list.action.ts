"use server";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { OrderAPI } from "@/api/order.api";
import { ListOrdersResponse } from "@/types/order";

export async function listOrder(searchParams: any) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");
  try {
    const res = await OrderAPI.get("/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: searchParams,
    });

    const data = res.data as ListOrdersResponse;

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
