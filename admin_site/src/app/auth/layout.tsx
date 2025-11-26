import React, { ReactNode } from "react";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <main className="h-screen flex items-center justify-center">
      {children}
    </main>
  );
}
