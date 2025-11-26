"use client";

import Link from "next/link";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../ui/card";
import { useState } from "react";

import { OTP } from "./otp";
import { Password } from "./password";

export function ResetForm() {
  const [tab, setTab] = useState<"code" | "password">("code");
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-[450px]">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            {tab === "code"
              ? "Enter the verification code sent to your email"
              : "Create your new password"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {tab === "code" && <OTP setTab={setTab}/>}

          {tab === "password" && <Password/>}
        </CardContent>

        <CardFooter>
          <p className="text-xs text-center w-full">
            Back to Login?{" "}
            <Link href="/auth/login" className="text-primary hover:underline">
              Click here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
