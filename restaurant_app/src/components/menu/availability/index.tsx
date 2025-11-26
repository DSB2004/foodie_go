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
import { User } from "@/types/user";
import { Loader2 } from "lucide-react";
import { useToggleActivationDish } from "@/hooks/useMenu";
import { Dish } from "@/types/menu";

export function ToggleAvailability({ dish }: { dish: Dish }) {
  const nextState = !dish.isAvailable ? "Available" : "Out of Stock";

  const { mutateAsync, isPending } = useToggleActivationDish();
  const handleToggle = async () => {
    await mutateAsync({ isAvailable: !dish.isAvailable, dishId: dish.id });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className="cursor-pointer"
        >
          {dish.isAvailable ? "Mark Out of Stock" : "Mark Available"}
        </DropdownMenuItem>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Availability</DialogTitle>
          <DialogDescription>
            Change availability of <strong>{dish.name}</strong> to{" "}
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
