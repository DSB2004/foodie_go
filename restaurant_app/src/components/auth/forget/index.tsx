"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useSignIn } from "@clerk/nextjs";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../ui/card";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  email: z.string().min(2).max(50),
});

export function ForgetForm() {
  const { replace } = useRouter();
  const { isLoaded, signIn, setActive } = useSignIn();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const { email } = values;
    if (!signIn) return;
    try {
      await signIn.create({
        identifier: email,
        strategy: "reset_password_email_code",
      });
      toast.success("Reset code sent to your email");
      replace("/auth/reset");
    } catch (err: any) {
      console.log(err.errors);
      toast.error(
        err.errors?.[0]?.message || "Failed to request for password change"
      );
    }
  }
  return (
    <>
      <Card className="w-[450px]">
        <CardHeader>
          <CardTitle>Forget Password</CardTitle>
          <CardDescription>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod,
            ipsam.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter email..." {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                disabled={
                  form.formState.isLoading ||
                  form.formState.isSubmitting ||
                  !isLoaded
                }
                className="w-full"
                type="submit"
              >
                {form.formState.isSubmitting ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>Submit</>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>

        <CardFooter className="">
          <p className="text-xs text-center w-full">
            Back to Login!{" "}
            <Link href="/auth/login" className="text-primary">
              Click Here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </>
  );
}
