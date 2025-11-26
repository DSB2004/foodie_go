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
import { Organisation } from "@/types/profile";
import { ShieldBan, ShieldCheck } from "lucide-react";
// import { useDisableRestaurant } from "@/hooks/useOrganisation";
import { useState } from "react";
export function Disable({ orgId, name, isDisabled }: Organisation) {
  const [open, setOpen] = useState(false);
  //   const { isPending, isSuccess, mutateAsync } = useDisableRestaurant({
  //     setOpen,
  //   });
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
            <strong>{isDisabled ? "activate" : "disable"}</strong> the
            restaurant <strong>{name}</strong>? This action will directly affect
            their regular operations.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-5">
          <DialogClose asChild>
            <Button
              //  disabled={isPending}
              variant="outline"
            >
              Cancel
            </Button>
          </DialogClose>

          <Button
            variant={isDisabled ? "default" : "destructive"}
            type="submit"
            // disabled={isPending}
            // onClick={() => mutateAsync({ orgId })}
          >
            {isDisabled ? "Activate" : "Disable"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
