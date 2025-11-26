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
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Card,
} from "../../ui/card";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  email: z.string().min(2).max(50),
  password: z
    .string()
    .min(8, { message: "Needs to be at least 8 characters long" }),
});

export function LoginForm() {
  const { replace } = useRouter();
  const { isLoaded, signIn, setActive } = useSignIn();
  if (!isLoaded) return <></>;
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const { email, password } = values;
    if (!signIn) return;
    try {
      const result = await signIn.create({ identifier: email, password });
      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        replace("/");
      }
    } catch (err: any) {
      toast.error(err.errors?.[0]?.message || "Failed to login");
    }
  }
  return (
    <>
      <Card className="w-[450px]">
        <CardHeader>
          <CardTitle>Login Account</CardTitle>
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
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter email..." {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Enter password..."
                        {...field}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                className="w-full"
                type="submit"
                disabled={
                  form.formState.isSubmitting ||
                  form.formState.isLoading ||
                  !isLoaded
                }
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
            Forget Password!{" "}
            <Link href="/auth/forget" className="text-primary">
              Click Here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </>
  );
}
