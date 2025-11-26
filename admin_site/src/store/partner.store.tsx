"use client";

import React, { createContext, useContext, useMemo, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { ListPartnersResponse } from "@/types/partner";
import { useSearchParams } from "next/navigation";
import { listPartners } from "@/actions/partner/list.action";
import { toast } from "sonner";

interface PartnerStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  data: ListPartnersResponse | undefined;
  error: Error | null;
}

const PartnerStoreContext = createContext<PartnerStoreInterface | null>(null);

function PartnerStoreContent({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();

  const filter = useMemo(() => {
    return {
      search: searchParams.get("search") || undefined,
      page: Number(searchParams.get("page") || "1"),
      limit: Number(searchParams.get("limit") || "10"),
    };
  }, [searchParams]);

  const { isFetching, isError, isLoading, data, error } = useQuery<
    ListPartnersResponse | undefined
  >({
    queryKey: ["partner", filter],
    queryFn: async () => {
      const res = await listPartners(filter);
      if (!res.success) {
        toast.error("Error loading partners info");
      }
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <PartnerStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error }}
    >
      {children}
    </PartnerStoreContext.Provider>
  );
}

export const PartnerStore = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<div className="p-4">Loading partner...</div>}>
      <PartnerStoreContent>{children}</PartnerStoreContent>
    </Suspense>
  );
};

export const usePartnerStore = () => {
  const ctx = useContext(PartnerStoreContext);
  if (!ctx) throw new Error("usePartnerStore must be used inside PartnerStore");
  return ctx;
};
