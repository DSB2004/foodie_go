import React, { ReactNode } from "react";
import { StatsStore } from "@/store/stats.store";
export default function layout({ children }: { children: ReactNode }) {
  return <StatsStore>{children}</StatsStore>;
}
