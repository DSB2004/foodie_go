"use client";

import { useStatsStore } from "@/store/stats.store";
import { StatCard } from "./card";
import { Status } from "./status";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function StatSkeleton() {
  return (
    <Card>
      <CardContent className="space-y-3 py-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3 w-28" />
      </CardContent>
    </Card>
  );
}

export default function Stats() {
  const { isLoading, isFetching, stats } = useStatsStore();
  const loading = isLoading || isFetching;

  return (
    <div className="grid grid-cols-4 gap-4">
      {loading ? (
        <>
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
          <StatSkeleton />
        </>
      ) : (
        <>
          <StatCard
            title="Total Orders"
            value={stats?.orderCount.toString() || ""}
            trend="+12.5%"
            trendDirection="up"
            highlight="Trending up this month"
            description="Orders processed in the last 30 days"
          />

          <StatCard
            title="Total Dishes"
            value={stats?.dishes || 0}
            trend="+12.5%"
            trendDirection="up"
            highlight="Menu updates needed"
            description="Review best-performing dishes"
          />

          <StatCard
            title="Tenants"
            value={stats?.users || 0}
            trend="+12.5%"
            trendDirection="up"
            highlight="Strong partner acquisition"
            description="Engagement exceeding expectations"
          />

          <Status />
        </>
      )}
    </div>
  );
}
