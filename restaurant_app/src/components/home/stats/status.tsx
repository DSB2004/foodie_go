"use client";

import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, PauseCircle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useProfileActivation } from "@/hooks/useProfile";
import { useProfileStore } from "@/store/profile.store";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function Status() {
  const { restaurant: data, isFetching, isLoading } = useProfileStore();
  const { mutateAsync, isPending } = useProfileActivation();

  const [isActive, setActive] = useState(false);

  const handleToggle = async (checked: boolean) => {
    if (!data) return;
    setActive(checked);
    try {
      await mutateAsync({ isActive: checked });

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
      <CardContent>
        <div className="flex items-start justify-between mb-14">
          <p className="text-sm font-semibold">Restaurant Status</p>
          <Switch
            id="visibility"
            checked={isActive}
            onCheckedChange={handleToggle}
            disabled={isPending || !data || isFetching || isLoading}
          />
        </div>

        {/* Title */}
        <p className="text-3xl font-bold tracking-tight mb-3">
          {isActive ? "Active" : "Inactive"}
        </p>

        {/* Dynamic content based on state */}
        {isActive ? (
          <>
            <p className="text-sm font-semibold flex items-center gap-1">
              Operating normally
              <TrendingUp size={12} className="opacity-70" />
            </p>
            <p className="text-sm text-muted-foreground">
              Currently accepting orders
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold flex items-center gap-1 text-muted-foreground">
              Restaurant is offline
              <PauseCircle size={12} className="opacity-70" />
            </p>
            <p className="text-sm text-muted-foreground">
              Not visible to users
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
