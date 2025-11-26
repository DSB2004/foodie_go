"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Dish } from "@/types/menu";
import { useDeleteDish } from "@/hooks/useMenu";
import { Loader2 } from "lucide-react";

export function DeleteDish({ dish }: { dish: Dish }) {
  const { isPending, mutateAsync } = useDeleteDish();

  const handleDelete = async () => {
    await mutateAsync({
      dishId: dish.id,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className="text-red-600 cursor-pointer"
        >
          Delete Dish
        </DropdownMenuItem>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Dish</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>{dish.name}</strong>? This
            action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline">Cancel</Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
          >
            {isPending ? <Loader2 className="animate-ping" /> : "Delete"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
