"use server";
import { clerkClient, auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const update = async ({ name }: { name: string }) => {
  const client = await clerkClient();
  const { userId } = await auth();
  if (!userId) redirect("/auth/login");
  try {
    await client.users.updateUser(userId, {
      firstName: name,
    });
    return { message: "User Updated Successfully", success: true };
  } catch (err) {
    return { message: "User Updated Failed", success: false };
  }
};
