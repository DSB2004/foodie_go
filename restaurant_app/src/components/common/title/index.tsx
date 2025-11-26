"use client";

import { ReactNode } from "react";
import { PanelLeft } from "lucide-react";
import { useMenu } from "@/provider/menu.provider";
import { Button } from "@/components/ui/button";

export default function Title({ children }: { children: ReactNode }) {
  const { toggle } = useMenu();

  return (
    <header className="flex items-center gap-3 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60  sticky top-0 z-10">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggle}
        className="h-8 w-8 shrink-0 hover:bg-accent"
        aria-label="Toggle menu"
      >
        <PanelLeft className="h-4 w-4" strokeWidth={1.5} />
      </Button>

      <div className="h-4 w-px bg-border" />

      <div className="flex items-center gap-2 text-sm font-medium min-w-0">
        {children}
      </div>
    </header>
  );
}
