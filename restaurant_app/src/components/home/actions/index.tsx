"use client";

import { useRouter } from "next/navigation";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList, Users } from "lucide-react";

export default function Action() {
  const { push } = useRouter();

  return (
    <div className="grid grid-cols-4 gap-4 w-full">
      {/* Orders */}
      <Card className="col-span-2">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-muted-foreground" />
              Order Management
            </CardTitle>
          </div>

          <CardDescription>
            Review and manage incoming customer orders with full visibility.
          </CardDescription>
        </CardHeader>

        <CardContent className="min-h-[40px]"></CardContent>

        <CardFooter className="flex justify-end">
          <Button variant="outline" onClick={() => push("/orders")}>
            View Orders
          </Button>
        </CardFooter>
      </Card>

      {/* Tenants */}
      <Card className="col-span-2">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              Tenant Administration
            </CardTitle>
          </div>

          <CardDescription>
            Manage tenants, configure access controls, and maintain accounts.
          </CardDescription>
        </CardHeader>

        <CardContent className="min-h-[40px]"></CardContent>

        <CardFooter className="flex justify-end">
          <Button variant="outline" onClick={() => push("/users")}>
            Manage Tenants
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
