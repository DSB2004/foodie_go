import React, { ReactNode } from "react";
import { OrderStore } from "@/store/order.store";
export default function layout({ children }: { children: ReactNode }) {
  return <OrderStore>{children}</OrderStore>;
}
