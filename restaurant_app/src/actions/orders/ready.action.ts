"use server";

import { OrderAPI } from "@/api/order.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export async function markOrderReady({ requestId }: { requestId: string }) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");
  try {
    await OrderAPI.post(
      `/${requestId}/ready`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, messagE: "Order accepted" };
  } catch (err) {
    return { success: false, message: "Failed to accept order" };
  }
}
