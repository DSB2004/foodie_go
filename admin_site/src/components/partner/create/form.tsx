"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form as FormWrapper,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreatePartner } from "@/hooks/usePartner";
import { Loader2 } from "lucide-react";
const formSchema = z.object({
  name: z.string().min(1, {
    message: "Partner name is required.",
  }),
  email: z.email({
    message: "Partner email is required.",
  }),
  phone: z.string().min(10, {
    message: "Partner phone is required.",
  }),
});

export default function Form({
  setData,
  setOpen,
  setDataOpen,
}: {
  setData: (
    data: {
      email: string;
      password: string;
      partnerId: string;
    } | null
  ) => void;
  setOpen: (val: boolean) => void;
  setDataOpen: (val: boolean) => void;
}) {
  const { mutateAsync, isPending } = useCreatePartner();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "Jane Doe",
      email: "janedoe@gmail.com",
      phone: "1234567890",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await mutateAsync(values);
      if (!res || !res.data) {
        // error handling if needed
        return;
      }
      setData(res.data.data);
      setDataOpen(true);
    } catch (err) {
      // error handling if needed
    } finally {
      setOpen(false);
    }
  }

  return (
    <>
      <FormWrapper {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Partner Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter partner name" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Partner Email</FormLabel>
                <FormControl>
                  <Input placeholder="Enter partner email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Partner Phone</FormLabel>
                <FormControl>
                  <Input placeholder="Enter partner phone" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button disabled={isPending} type="submit" className="w-full">
            {isPending ? <Loader2 className="animate-spin" /> : <>Save</>}
          </Button>
        </form>
      </FormWrapper>
    </>
  );
}
