"use server";

import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const getUser = async () => {
  const user = await currentUser();
  if (!user) redirect("/auth/login");
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
    email: user.emailAddresses?.[0]?.emailAddress || null,
    imageUrl: user.imageUrl,
    username: user.username,
  };
};
