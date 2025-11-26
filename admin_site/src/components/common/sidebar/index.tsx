"use client";

import React, { ReactNode, useCallback } from "react";

import { useMenu } from "@/provider/menu.provider";

import { User, Building, Home } from "lucide-react";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";

type NavItemProps = LinkProps & {
  children: ReactNode;
  className?: string;
  active: boolean;
  icon: ReactNode;
};

export function NavItem({
  children,
  active,
  icon,
  className = "",
  ...props
}: NavItemProps) {
  const { isOpen } = useMenu();
  return (
    <Link
      {...props}
      className={`
      
         flex  ${
           active ? "bg-sidebar-primary text-black" : ""
         }   items-center rounded-md ${className}`}
    >
      <div className={` p-2.5 flex items-center justify-center`}>{icon}</div>

      <div
        className={`box-border   ${
          isOpen ? "w-56" : "w-0"
        } transition-all duration-300 overflow-hidden`}
      >
        {children}
      </div>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const active = useCallback(
    (path: string) => {
      return pathname.includes(path);
    },
    [pathname]
  );
  return (
    <aside className={`h-full overflow-hidden  transition-all duration-300 `}>
      <div className={` flex flex-col gap-4 p-2`}>
        <NavItem icon={<Home size={20} />} href={"/"} active={pathname === "/"}>
          <span className="text-sm">Home</span>
        </NavItem>
        <NavItem
          icon={<User size={20} />}
          href={"/partner"}
          active={active("partner")}
        >
          <span className="text-sm">Partners</span>
        </NavItem>

        <NavItem
          icon={<Building size={20}></Building>}
          href={"/organisations"}
          active={active("organisations")}
        >
          <span className="text-sm">Restaurants</span>
        </NavItem>
      </div>
    </aside>
  );
}
