import React, { ReactNode } from "react";
import { MenuStore } from "@/store/menu.store";
import { OrdersStore } from "@/store/order.store";
export default function layout({ children }: { children: ReactNode }) {
  return <OrdersStore>{children}</OrdersStore>;
}
