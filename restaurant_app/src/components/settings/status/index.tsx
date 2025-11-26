"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useProfileStore } from "@/store/profile.store";
import { useProfileActivation } from "@/hooks/useProfile";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Status() {
  const { restaurant: data, isFetching, isLoading } = useProfileStore();
  const { mutateAsync, isPending } = useProfileActivation();
  const [isActive, setActive] = useState(false);
  const handleToggle = async (checked: boolean) => {
    if (!data) return;
    setActive(checked);
    try {
      await mutateAsync({
        isActive: checked,
      });

      toast.success(
        checked
          ? "Restaurant is now visible to users."
          : "Restaurant has been hidden from users."
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to update visibility status.");
    }
  };

  useEffect(() => {
    setActive(data?.restaurant.isActive ?? false);
  }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-5">
          <span>Restaurant Visibility</span>
          {isActive ? (
            <Badge className="bg-green-500/10 text-green-500">Active</Badge>
          ) : (
            <Badge
              variant="secondary"
              className="bg-muted text-muted-foreground"
            >
              Hidden
            </Badge>
          )}
        </CardTitle>

        <CardDescription>
          Control whether your restaurant is visible to customers on the
          platform. You can toggle it anytime based on your operational
          availability.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex items-center gap-4 ">
        <Label htmlFor="visibility" className="text-sm font-medium">
          Visibility Status
        </Label>

        <div className="">
          <Switch
            id="visibility"
            checked={isActive}
            onCheckedChange={handleToggle}
            disabled={isPending || !data || isFetching || isLoading}
          />
        </div>
      </CardContent>

      <CardFooter>
        <CardDescription className="text-sm text-muted-foreground">
          {isActive ? (
            <>
              Your restaurant is currently <strong>public</strong> and visible
              to all customers searching in your area.
            </>
          ) : (
            <>
              Your restaurant is currently <strong>hidden</strong>. Customers
              will not be able to view or order from it until visibility is
              re-enabled.
            </>
          )}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
