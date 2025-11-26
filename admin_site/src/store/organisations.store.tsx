"use client";

import React, { createContext, useContext, useMemo, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { ListOrganisationsResponse } from "@/types/organisation";
import { useSearchParams } from "next/navigation";
import { listOrganisations } from "@/actions/organisation/list.action";
import { toast } from "sonner";

interface OrganisationsStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  data: ListOrganisationsResponse | undefined;
  error: Error | null;
}

const OrganisationsStoreContext =
  createContext<OrganisationsStoreInterface | null>(null);

function OrganisationsStoreContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();

  const filter = useMemo(() => {
    return {
      search: searchParams.get("search") || undefined,
      page: Number(searchParams.get("page") || "1"),
      limit: Number(searchParams.get("limit") || "10"),
    };
  }, [searchParams]);

  const { isFetching, isError, isLoading, data, error } = useQuery<
    ListOrganisationsResponse | undefined
  >({
    queryKey: ["organisations", filter],
    queryFn: async () => {
      const res = await listOrganisations(filter);
      if (!res.success) {
        toast.error("Error loading restaurants info");
      }
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <OrganisationsStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error }}
    >
      {children}
    </OrganisationsStoreContext.Provider>
  );
}

export const OrganisationsStore = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <Suspense fallback={<div className="p-4">Loading restaurants...</div>}>
      <OrganisationsStoreContent>{children}</OrganisationsStoreContent>
    </Suspense>
  );
};

export const useOrganisationsStore = () => {
  const ctx = useContext(OrganisationsStoreContext);
  if (!ctx)
    throw new Error(
      "useOrganisationsStore must be used inside OrganisationsStore"
    );
  return ctx;
};
