import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  trend: string;
  trendDirection: "up" | "down";
  highlight: string;
  description: string;
}

export function StatCard({
  title,
  value,
  trend,
  trendDirection,
  highlight,
  description,
}: StatCardProps) {
  return (
    <Card className="">
      <CardContent className="">
        <div className="flex items-start justify-between mb-14">
          <p className="text-sm font-semibold ">{title}</p>

          {/* Trend Bubble */}
          <span
            className={cn(
              "text-xs px-2 py-1 rounded-full flex items-center gap-1",
              trendDirection === "up"
                ? "bg-white/10 text-green-400"
                : "bg-white/10 text-red-400"
            )}
          >
            {trendDirection === "up" ? (
              <TrendingUp size={12} />
            ) : (
              <TrendingDown size={12} />
            )}
            {trend}
          </span>
        </div>

        <p className="text-3xl font-bold tracking-tight  mb-3">{value}</p>

        <p className="text-sm font-semibold flex items-center gap-1">
          {highlight}
          <TrendingUp size={12} className="opacity-70" />
        </p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
