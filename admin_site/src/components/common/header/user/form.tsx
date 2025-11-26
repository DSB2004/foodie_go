import { useMemo } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Pencil, LogOut, Loader2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import { z } from "zod";
import { User } from "@/types/verification";
import { useUpdate } from "@/hooks/useUser";
import { useClerk } from "@clerk/nextjs";

const formSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.email(),
});

export default function UserForm({ user }: { user: User }) {
  const { mutateAsync, isPending } = useUpdate();
  const initials = useMemo(() => {
    return (
      user?.fullName
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase() || "U"
    );
  }, [user]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user.fullName || user.firstName || "",
      email: user.email as string,
    },
  });
  async function onSubmit(values: z.infer<typeof formSchema>) {
    await mutateAsync(values);
  }

  const { signOut } = useClerk();
  return (
    <div className="flex flex-col gap-3 py-2">
      <div className="flex items-start gap-3">
        <Avatar className="w-10 h-10">
          <AvatarImage
            src={user?.imageUrl || "https://github.com/shadcn.png"}
            alt={user?.fullName || "User Avatar"}
          />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full space-y-2"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <input
                      className="border-none! outline-none!  border-b border-muted"
                      placeholder="Add a updated name..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="text-xs text-muted-foreground">
              {form.getValues("email")}
            </div>
            <div className="pt-3 mt-5 flex justify-end  gap-2">
              <Button disabled={isPending} variant="outline" className="w-fit">
                {isPending ? <Loader2 className="animate-spin" /> : <Pencil />}
              </Button>
              <Button
                onClick={() => signOut()}
                variant="destructive"
                type="button"
                className="w-fit "
              >
                <LogOut />
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
