"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  CardHeader,
} from "@/components/ui/card";
import { useStatsStore } from "@/store/stats.store";
import { TrendingUp, TrendingDown } from "lucide-react";

export function RevenueStats() {
  const { stats, isLoading, isFetching } = useStatsStore();
  return (
    <Card>
      <CardHeader className="">
        <CardTitle>Revenue Summary</CardTitle>
        <CardDescription>
          Showing total revenue history for last 3 months
        </CardDescription>
      </CardHeader>
      <CardContent className="">
        <p className="text-3xl font-bold tracking-tight mb-2">
          ₹{stats?.totalRevenue ?? 0}
        </p>

        <div className="flex items-center gap-1 mb-6">
          <span className="text-sm font-semibold flex items-center gap-1">
            Overall growth
            <TrendingUp size={12} className="opacity-80 text-green-500" />
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Last 7 days</p>
            <p className="text-sm font-medium">
              ₹{stats?.last7DaysRevenue ?? 0}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Last 30 days</p>
            <p className="text-sm font-medium">
              ₹{stats?.last30DaysRevenue ?? 0}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Average per day</p>
            <p className="text-sm font-medium">
              ₹{stats?.avgRevenuePerOrder ?? 0}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          Revenue is stable compared to the previous cycle.
        </p>
      </CardContent>
    </Card>
  );
}
