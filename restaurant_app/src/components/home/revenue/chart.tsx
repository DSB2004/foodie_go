"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useStatsStore } from "@/store/stats.store";

export function RevenueChart() {
  const { stats, isLoading, isFetching } = useStatsStore();
  const loading = isLoading || isFetching;

  // Parse and sort hour-wise
  const graphData =
    stats?.graph?.hourlyRevenue
      ?.map((d) => ({
        date: d.hour, // e.g., "15:00"
        revenue: Number(d.revenue),
      }))
      .sort((a, b) => {
        const toNumber = (h: string) => Number(h.split(":")[0]); // "15:00" → 15
        return toNumber(a.date) - toNumber(b.date);
      }) ?? [];

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig;

  // ⏳ Loading State
  if (loading)
    return (
      <Card className="col-span-2">
        <CardContent className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
          Loading revenue history...
        </CardContent>
      </Card>
    );

  // ❌ Empty Data State
  if (!loading && graphData.length === 0)
    return (
      <Card className="col-span-2">
        <CardContent className="h-[250px] flex items-center justify-center text-sm text-muted-foreground">
          No revenue activity recorded in the last 24 hours.
        </CardContent>
      </Card>
    );

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Revenue History (Last 24 Hours)</CardTitle>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={graphData} margin={{ left: 12, right: 12 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              {/* X Axis */}
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={12}
              />

              {/* Tooltip */}
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    nameKey="revenue"
                    labelFormatter={(label) => `Hour ${label}`}
                  />
                }
              />

              {/* Gradient Fill */}
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="hsl(var(--primary))"
                    stopOpacity={0.45}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(var(--primary))"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="hsl(var(--primary))"
                fill="url(#areaFill)"
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
