"use client";

import React, { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { getStats } from "@/actions/stats/stats.action";
import { Stats } from "@/types/common";
import { useAuth } from "@clerk/nextjs";
interface StatsStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  stats: Stats | undefined;
  error: Error | null;
}

const StatsStoreContext = createContext<StatsStoreInterface | null>(null);

export const StatsStore = ({ children }: { children: React.ReactNode }) => {
  const { userId, orgId } = useAuth();

  const {
    isFetching,
    isError,
    isLoading,
    data: stats,
    error,
  } = useQuery<Stats | undefined>({
    queryKey: ["stats", orgId],

    queryFn: async () => {
      const res = await getStats();
      console.log(res.data);
      return res.data;
    },
    enabled: !!userId && !!orgId,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <StatsStoreContext.Provider
      value={{ isLoading, isError, isFetching, stats, error }}
    >
      {children}
    </StatsStoreContext.Provider>
  );
};

export const useStatsStore = () => {
  const ctx = useContext(StatsStoreContext);
  if (!ctx) throw new Error("useStatsStore must be used inside StatsStore");
  return ctx;
};
