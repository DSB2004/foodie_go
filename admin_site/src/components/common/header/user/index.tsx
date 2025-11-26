"use client";

import React, { useMemo } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useUserStore } from "@/store/user.store";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Form from "./form";

export default function User() {
  const { isLoading, user } = useUserStore();
  const initials = useMemo(() => {
    return (
      user?.fullName
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase() || "U"
    );
  }, [user]);

  if (isLoading) {
    return <Skeleton className="w-8 h-8 rounded-full" />;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button>
          <Avatar className="w-8 h-8 hover:ring-2 hover:ring-ring transition">
            <AvatarImage
              src={user?.imageUrl || "https://github.com/shadcn.png"}
              alt={user?.fullName || "User Avatar"}
            />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>User Information</DialogTitle>
          <DialogDescription>
            Manage your account details and preferences.
          </DialogDescription>
        </DialogHeader>
        <Form user={user}></Form>
      </DialogContent>
    </Dialog>
  );
}
