import React, { ReactNode } from "react";
import { getRestaurantDetails } from "@/actions/restaurant/get.action";
import { redirect } from "next/navigation";

export default async function layout({ children }: { children: ReactNode }) {
  const res = await getRestaurantDetails();
  if (!res.data?.accountExist) redirect("/settings?action=ACCOUNT_NOT_FOUND");
  if (!res.data.bankDetailsExist)
    redirect("/settings?action=BANKING_NOT_FOUND");
  return <>{children}</>;
}
