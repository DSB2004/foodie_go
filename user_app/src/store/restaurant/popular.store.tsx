import React, { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  searchRestaurants,
  SearchRestaurantResponse,
} from "@/action/restaurant/search.action";

import { useAuth } from "@clerk/clerk-react";

interface PopularNearMeStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  data: SearchRestaurantResponse;
  error: Error | null;
}

const PopularNearMeStoreContext =
  createContext<PopularNearMeStoreInterface | null>(null);

export const PopularNearMeStore = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { isFetching, isError, isLoading, data, error } = useQuery<
    SearchRestaurantResponse | undefined
  >({
    queryKey: ["near-me"],

    queryFn: async () => {
      const res = await searchRestaurants();
      return res;
    },

    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <PopularNearMeStoreContext.Provider
      value={{ isLoading, isError, isFetching, data, error }}
    >
      {children}
    </PopularNearMeStoreContext.Provider>
  );
};

export const usePopularNearMeStore = () => {
  const ctx = useContext(PopularNearMeStoreContext);
  if (!ctx)
    throw new Error(
      "usePopularNearMeStore must be used inside PopularNearMeStore"
    );
  return ctx;
};
