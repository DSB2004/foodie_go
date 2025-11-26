import React, { ReactNode } from "react";
import Header from "@/components/common/header";
import Sidebar from "@/components/common/sidebar";
import { UserStore } from "@/store/user.store";
import { MenuProvider } from "@/provider/menu.provider";
export default function layout({ children }: { children: ReactNode }) {
  return (
    <>
      <MenuProvider>
        <UserStore>
          <Header></Header>
          <main className="flex-1 flex">
            <Sidebar></Sidebar>
            <section className="flex-1  overflow-y-auto">{children}</section>
          </main>
        </UserStore>
      </MenuProvider>
    </>
  );
}
