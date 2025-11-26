"use client";
import { useMenu } from "@/provider/menu.provider";
import Theme from "./theme";
import User from "./user";
import { MenuIcon } from "lucide-react";
export default function Header() {
  const { toggle } = useMenu();

  return (
    <header className="border p-2 flex justify-between items-center">
      <h2 className="text-lg font-semibold">Foodie Go Admin</h2>
      <div className="flex items-center gap-2">
        <Theme></Theme>
        <User></User>

        <MenuIcon className="h-[1.2rem]" onClick={() => toggle()}></MenuIcon>
      </div>
    </header>
  );
}
