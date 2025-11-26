"use client";
import React, { ReactNode } from "react";
import { PartnerStore } from "@/store/partner.store";
export default function layout({ children }: { children: ReactNode }) {
  return <PartnerStore>{children}</PartnerStore>;
}
