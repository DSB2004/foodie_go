"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useSignIn } from "@clerk/nextjs";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const codeSchema = z.object({
  code: z.string().length(6, { message: "Code must be 6 digits" }),
});

export function OTP({
  setTab,
}: {
  setTab: (val: "code" | "password") => void;
}) {
  const { isLoaded, signIn } = useSignIn();

  const form = useForm<z.infer<typeof codeSchema>>({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  });

  async function onSubmit(values: z.infer<typeof codeSchema>) {
    if (!signIn) return;

    try {
      await signIn.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code: values.code,
      });
      
      toast.success("Code verified! Now set your new password");
      setTab("password");
    } catch (err) {
      toast.error("Invalid verification code");
    }
  }

  const disable =
    form.formState.isLoading || form.formState.isSubmitting || !isLoaded;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem className="flex items-center justify-center">
              <FormControl>
                <InputOTP
                  maxLength={6}
                  value={field.value}
                  onChange={field.onChange}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          className="w-full"
          type="submit"
          disabled={disable || form.watch("code").length < 6}
        >
          {disable ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Verify Code"
          )}
        </Button>
      </form>
    </Form>
  );
}
