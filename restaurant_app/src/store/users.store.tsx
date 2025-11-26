"use client";

import React, { createContext, useContext, useMemo, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { ListUsersResponse } from "@/types/user";
import { useSearchParams } from "next/navigation";
import { listUsers } from "@/actions/users/list.action";
import { toast } from "sonner";

interface UsersStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  data: ListUsersResponse | undefined;
  error: Error | null;
}

const UsersStoreContext = createContext<UsersStoreInterface | null>(null);

function UsersStoreContent({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();

  const filter = useMemo(() => {
    return {
      search: searchParams.get("search") || undefined,
      page: Number(searchParams.get("page") || "1"),
      limit: Number(searchParams.get("limit") || "10"),
    };
  }, [searchParams]);

  const { isFetching, isError, isLoading, data, error } = useQuery<
    ListUsersResponse | undefined
  >({
    queryKey: ["users", filter],
    queryFn: async () => {
      const res = await listUsers(filter);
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
    <UsersStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error }}
    >
      {children}
    </UsersStoreContext.Provider>
  );
}

export const UsersStore = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<></>}>
      <UsersStoreContent>{children}</UsersStoreContent>
    </Suspense>
  );
};

export const useUsersStore = () => {
  const ctx = useContext(UsersStoreContext);
  if (!ctx) throw new Error("useUsersStore must be used inside UsersStore");
  return ctx;
};
