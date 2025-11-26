"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Organisation } from "@/types/organisation";
import { ShieldBan, ShieldCheck } from "lucide-react";
import { useDisablePartner } from "@/hooks/usePartner";
import { useState } from "react";
import { Partner } from "@/types/partner";
export function Disable({ isDisabled, id, name }: Partner) {
  const [open, setOpen] = useState(false);
  const { isPending,  mutateAsync } = useDisablePartner({
    setOpen,
  });
  return (
    <Dialog onOpenChange={(v) => setOpen(v)}>
      <DialogTrigger asChild>
        <Button variant={"ghost"} size={"sm"}>
          {isDisabled ? <ShieldCheck /> : <ShieldBan />}
        </Button>
      </DialogTrigger>

      <DialogContent className="">
        <DialogHeader>
          <DialogTitle>Change Status</DialogTitle>
          <DialogDescription>
            Are you sure you want to{" "}
            <strong>{isDisabled ? "activate" : "disable"}</strong> the partner{" "}
            <strong>{name}</strong>? This action will directly affect their
            regular operations.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-5">
          <DialogClose asChild>
            <Button disabled={isPending} variant="outline">
              Cancel
            </Button>
          </DialogClose>

          <Button
            variant={isDisabled ? "default" : "destructive"}
            type="submit"
            disabled={isPending}
            onClick={() => mutateAsync({ partnerId: id })}
          >
            {isDisabled ? "Activate" : "Disable"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
