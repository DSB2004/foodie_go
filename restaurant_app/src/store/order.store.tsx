"use client";

import React, { createContext, useContext, useMemo, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { GetOrderDetailsResponse, ListOrdersResponse } from "@/types/order";
import { useParams, useSearchParams } from "next/navigation";
import { listOrder } from "@/actions/orders/list.action";
import { toast } from "sonner";
import { getOrder } from "@/actions/orders/get.action";
interface OrdersStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  data: ListOrdersResponse | undefined;
  error: Error | null;
}

const OrdersStoreContext = createContext<OrdersStoreInterface | null>(null);

function OrdersStoreContent({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();

  const filter = useMemo(() => {
    return {
      page: Number(searchParams.get("page") || "1"),
      limit: Number(searchParams.get("limit") || "10"),
    };
  }, [searchParams]);

  const { isFetching, isError, isLoading, data, error } = useQuery<
    ListOrdersResponse | undefined
  >({
    queryKey: ["order", filter],
    queryFn: async () => {
      const res = await listOrder(filter);
      if (!res.success) {
        toast.error("Error loading orders info");
      }
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <OrdersStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error }}
    >
      {children}
    </OrdersStoreContext.Provider>
  );
}

export const OrdersStore = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<></>}>
      <OrdersStoreContent>{children}</OrdersStoreContent>
    </Suspense>
  );
};

export const useOrdersStore = () => {
  const ctx = useContext(OrdersStoreContext);
  if (!ctx) throw new Error("useOrdersStore must be used inside OrdersStore");
  return ctx;
};

interface OrderStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  refetch: () => void;
  data: GetOrderDetailsResponse | undefined;
  error: Error | null;
}

const OrderStoreContext = createContext<OrderStoreInterface | null>(null);

function OrderStoreContent({ children }: { children: React.ReactNode }) {
  const { id } = useParams();

  const { isFetching, isError, isLoading, data, error, refetch } = useQuery<
    GetOrderDetailsResponse | undefined
  >({
    queryKey: ["order", id],
    queryFn: async () => {
      if (!id) return;
      const res = await getOrder(id.toString());
      if (!res.success) {
        toast.error("Error loading order info");
      }
      return res.data;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <OrderStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error, refetch }}
    >
      {children}
    </OrderStoreContext.Provider>
  );
}

export const OrderStore = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<></>}>
      <OrderStoreContent>{children}</OrderStoreContent>
    </Suspense>
  );
};

export const useOrderStore = () => {
  const ctx = useContext(OrderStoreContext);
  if (!ctx) throw new Error("useOrderStore must be used inside OrderStore");
  return ctx;
};
