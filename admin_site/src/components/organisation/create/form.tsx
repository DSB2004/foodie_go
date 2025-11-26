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
import { useCreateRestaurant } from "@/hooks/useOrganisation";
import { Loader2 } from "lucide-react";
const formSchema = z.object({
  orgName: z.string().min(1, {
    message: "Organisation name is required.",
  }),
  adminEmail: z.email({
    message: "Admin email is required.",
  }),
  adminName: z.string().min(2, {
    message: "Admin name is required.",
  }),
});

export default function Form({
  setData,
  setOpen,
  setDataOpen,
}: {
  setData: (
    data: {
      adminEmail: string;
      password: string;
      organizationId: string;
    } | null
  ) => void;
  setOpen: (val: boolean) => void;
  setDataOpen: (val: boolean) => void;
}) {
  const { mutateAsync, isPending } = useCreateRestaurant();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      orgName: "",
      adminEmail: "",
      adminName: "",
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
            name="orgName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Restaurant Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter restaurant's name" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="adminName"
            render={({ field }) => (
              <FormItem>
                <FormLabel> Admin Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter admin's name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="adminEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Admin Email</FormLabel>
                <FormControl>
                  <Input placeholder="Enter admin's email" {...field} />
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
