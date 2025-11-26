"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { User } from "@/types/user";
import { Loader2 } from "lucide-react";
import { useToggleSuspendUser } from "@/hooks/useUsers";

export function ToggleAvailability({ user }: { user: User }) {
  const nextState = user.isSuspended ? "Activated" : "Suspended";
  const nextValue = !user.isSuspended;

  const { mutateAsync, isPending } = useToggleSuspendUser();
  const handleToggle = async () => {
    await mutateAsync({ isSuspended: !user.isSuspended, userId: user.id });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className="cursor-pointer"
        >
          {user.isSuspended ? "Mark Suspended" : "Mark Activated"}
        </DropdownMenuItem>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Availability</DialogTitle>
          <DialogDescription>
            Change availability of <strong>{user.name}</strong> to{" "}
            <strong>{nextState}</strong>?
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-end gap-2 mt-6">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleToggle} disabled={isPending}>
            {isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <>{nextState}</>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
