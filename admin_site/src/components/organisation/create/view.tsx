"use client";

import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
export function ShareCredential({
  data,
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (val: boolean) => void;
  data: {
    adminEmail: string;
    password: string;
    organizationId: string;
  } | null;
}) {
  if (!data || data === null) return null;

  const { adminEmail, password } = data;

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(
        `Email: ${adminEmail}\nPassword: ${password}`
      );
      toast.success("Credentials copied to clipboard");
    } catch (error) {
      console.error("Failed to copy:", error);
      toast.error("Failed to copy");
    }
  }, [adminEmail, password]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Restaurant Created</DialogTitle>
          <DialogDescription>
            Make sure to copy the admin email and password.{" "}
            <strong>This information will not be shown again.</strong>
          </DialogDescription>
        </DialogHeader>
        <Tooltip>
          <TooltipTrigger asChild onClick={copyToClipboard}>
            <div className="my-4 space-y-3">
              <div className="bg-muted p-3 rounded-md">
                <p className="text-xs text-muted-foreground mb-1">
                  Admin Email
                </p>
                <p className="truncate font-medium">{adminEmail}</p>
              </div>
              <div className="bg-muted p-3 rounded-md">
                <p className="text-xs text-muted-foreground mb-1">Password</p>
                <p className="truncate font-mono font-medium">{password}</p>
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>Click to Copy</TooltipContent>
        </Tooltip>
        <DialogFooter className="gap-2">
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
