"use client";

import { ReactNode } from "react";
import { ClerkProvider as ClerkProviderWrapper } from "@clerk/nextjs";

export function ClerkProvider({ children }: { children: ReactNode }) {
  return <ClerkProviderWrapper>{children}</ClerkProviderWrapper>;
}
