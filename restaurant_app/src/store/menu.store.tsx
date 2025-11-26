"use client";

import React, { createContext, useContext, useMemo, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { ListDishesResponse } from "@/types/menu";
import { useSearchParams } from "next/navigation";
import { listMenu } from "@/actions/menu/list.action";
import { toast } from "sonner";

interface MenuStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  data: ListDishesResponse | undefined;
  error: Error | null;
}

const MenuStoreContext = createContext<MenuStoreInterface | null>(null);

function MenuStoreContent({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();

  const filter = useMemo(() => {
    return {
      search: searchParams.get("search") || undefined,
      page: Number(searchParams.get("page") || "1"),
      limit: Number(searchParams.get("limit") || "10"),
    };
  }, [searchParams]);

  const { isFetching, isError, isLoading, data, error } = useQuery<
    ListDishesResponse | undefined
  >({
    queryKey: ["menu", filter],
    queryFn: async () => {
      const res = await listMenu(filter);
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
    <MenuStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error }}
    >
      {children}
    </MenuStoreContext.Provider>
  );
}

export const MenuStore = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<></>}>
      <MenuStoreContent>{children}</MenuStoreContent>
    </Suspense>
  );
};

export const useMenuStore = () => {
  const ctx = useContext(MenuStoreContext);
  if (!ctx) throw new Error("useMenuStore must be used inside MenuStore");
  return ctx;
};
