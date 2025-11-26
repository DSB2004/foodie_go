"use client";

import { ReactNode } from "react";
import { PanelLeft } from "lucide-react";
import { useMenu } from "@/provider/menu.provider";
export default function Title({ children }: { children: ReactNode }) {
  const { toggle } = useMenu();
  return (
    <article className="flex gap-2  p-3 items-center border-b">
      <PanelLeft onClick={() => toggle()} strokeWidth={1} />
      <span className="text-muted">|</span>
      {children}
    </article>
  );
}
