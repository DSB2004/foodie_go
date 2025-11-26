"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Form from "./form";
import { ShareCredential } from "./view";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
export default function Create() {
  const [open, setOpen] = useState(false);
  const [dataOpen, setDataOpen] = useState(false);
  const [data, setData] = useState<{
    email: string;
    password: string;
    partnerId: string;
  } | null>(null);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus></Plus>
        Add Restaurant
      </Button>
      <ShareCredential
        open={dataOpen}
        setOpen={setDataOpen}
        data={data}
      ></ShareCredential>
      <Dialog open={open} onOpenChange={(e) => setOpen(e)}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader className="mb-5">
            <DialogTitle>Add Partner</DialogTitle>
            <DialogDescription>
              Onboard new partner here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <Form
            setData={setData}
            setDataOpen={setDataOpen}
            setOpen={setOpen}
          ></Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
