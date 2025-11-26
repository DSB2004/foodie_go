"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useBankDetailsUpdate } from "@/hooks/useProfile";
import { Loader2 } from "lucide-react";
import { useProfileStore } from "@/store/profile.store";

const bankFormSchema = z.object({
  accountNumber: z
    .string()
    .min(8, "Account number must be at least 8 digits")
    .max(20, "Account number too long"),
  IFSC_code: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code"),
  bankName: z.string().min(2, "Bank name is required"),
});

type BankFormValues = z.infer<typeof bankFormSchema>;

export default function BankAccount() {
  const { mutateAsync, isPending } = useBankDetailsUpdate();
  const { restaurant: data, isLoading, isFetching } = useProfileStore();

  const form = useForm<BankFormValues>({
    resolver: zodResolver(bankFormSchema),
  });
  useEffect(() => {
    if (data?.restaurant) {
      form.reset({
        IFSC_code: data.restaurant.IFSC_code || "",
        bankName: data.restaurant.BankName || "",
        accountNumber: data.restaurant.account_number || "",
      });
    }
  }, [data, form]);

  const onSubmit = async (values: BankFormValues) => {
    await mutateAsync(values);
  };

  const disable = !data || isLoading || isFetching;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="">
        <Card>
          <CardHeader>
            <CardTitle>Bank Details</CardTitle>
            <CardDescription></CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                  <FormControl>
                    <Input
                      disabled={disable}
                      placeholder="Enter account number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="IFSC_code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>IFSC Code</FormLabel>
                  <FormControl>
                    <Input
                      disabled={disable}
                      placeholder="e.g. HDFC0001234"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bankName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bank Name</FormLabel>
                  <FormControl>
                    <Input
                      disabled={disable}
                      placeholder="Enter bank name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-fit px-5! font-bold!"
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>Save Bank Details</>
              )}
            </Button>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
