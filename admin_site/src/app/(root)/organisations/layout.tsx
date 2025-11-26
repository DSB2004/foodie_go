"use client";
import React, { ReactNode } from "react";
import { OrganisationsStore } from "@/store/organisations.store";
export default function layout({ children }: { children: ReactNode }) {
  return <OrganisationsStore>{children}</OrganisationsStore>;
}
