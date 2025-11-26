"use server";
import { StatsAPI } from "@/api/stats.api";
import { Stats } from "@/types/common";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export const getStats = async () => {
  try {
    const { getToken, orgId } = await auth();
    const token = await getToken();
    if (!token || !orgId) redirect("/auth/sign-in");
    const res = await StatsAPI.get(`/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return {
      data: res.data as Stats,
      success: true,
      message: res.data.message,
    };
  } catch (err) {
    return { success: false, message: "Internal Server Error" };
  }
};
