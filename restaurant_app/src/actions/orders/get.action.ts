"use server";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { OrderAPI } from "@/api/order.api";
import { GetOrderDetailsResponse } from "@/types/order";

export async function getOrder(id: string) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");
  try {
    const res = await OrderAPI.get(`/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = res.data as GetOrderDetailsResponse;

    return {
      success: true,
      data,
      message: "Order found",
    };
  } catch (err: any) {
    return {
      success: false,
      message: "Failed request",
    };
  }
}
