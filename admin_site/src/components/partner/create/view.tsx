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
    email: string;
    password: string;
    partnerId: string;
  } | null;
}) {
  if (!data || data === null) return null;

  const { email, password } = data;

  const copyToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(
        `Email: ${email}\nPassword: ${password}`
      );
      toast.success("Credentials copied to clipboard");
    } catch (error) {
      console.error("Failed to copy:", error);
      toast.error("Failed to copy");
    }
  }, [email, password]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Partner Created</DialogTitle>
          <DialogDescription>
            Make sure to copy the admin email and password.{" "}
            <strong>This information will not be shown again.</strong>
          </DialogDescription>
        </DialogHeader>
        <Tooltip>
          <TooltipTrigger asChild onClick={copyToClipboard}>
            <div className="my-4 space-y-3">
              <div className="bg-muted p-3 rounded-md">
                <p className="text-xs text-muted-foreground mb-1">Email</p>
                <p className="truncate font-medium">{email}</p>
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
