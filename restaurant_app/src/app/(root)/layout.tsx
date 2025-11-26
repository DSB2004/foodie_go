import React, { ReactNode } from "react";
import Header from "@/components/common/header";
import Sidebar from "@/components/common/sidebar";
import { UserStore } from "@/store/user.store";
import { ProfileStore } from "@/store/profile.store";
import { MenuProvider } from "@/provider/menu.provider";
import OrderProvider from "@/provider/order.provider";
import IncomingOrderDialog from "@/components/incoming";
export default function layout({ children }: { children: ReactNode }) {
  return (
    <>
      <UserStore>
        <ProfileStore>
          <OrderProvider>
            <MenuProvider>
              <IncomingOrderDialog></IncomingOrderDialog>
              <Header></Header>
              <main className="flex-1 flex overflow-hidden">
                <Sidebar></Sidebar>
                <section className="flex-1  overflow-y-auto">
                  {children}
                </section>
              </main>
            </MenuProvider>
          </OrderProvider>
        </ProfileStore>
      </UserStore>
    </>
  );
}
