import React, { ReactNode } from "react";
import { MenuStore } from "@/store/menu.store";
export default function layout({ children }: { children: ReactNode }) {
  return <MenuStore>{children}</MenuStore>;
}
