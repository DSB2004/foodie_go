"use server";

import { OrderAPI } from "@/api/order.api";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export async function acceptOrder({ requestId }: { requestId: string }) {
  const { getToken, orgId } = await auth();
  const token = await getToken();
  if (!token || !orgId) redirect("/auth/sign-in");
  try {
    await OrderAPI.post(
      `/${requestId}/accept`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return { success: true, message: "Order accepted" };
  } catch (err: any) {
    console.log(err.response.data);
    return { success: false, message: "Failed to accept order" };
  }
}
