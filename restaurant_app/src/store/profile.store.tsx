"use client";

import React, { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { getRestaurantDetails } from "@/actions/restaurant/get.action";
import { GetRestaurantResponse, Restaurant } from "@/types/profile";
import { useAuth } from "@clerk/nextjs";
interface ProfileStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  restaurant: GetRestaurantResponse | undefined;
  error: Error | null;
}

const ProfileStoreContext = createContext<ProfileStoreInterface | null>(null);

export const ProfileStore = ({ children }: { children: React.ReactNode }) => {
  const { userId, orgId } = useAuth();

  const {
    isFetching,
    isError,
    isLoading,
    data: restaurant,
    error,
  } = useQuery<GetRestaurantResponse | undefined>({
    queryKey: ["profile", userId, orgId],

    queryFn: async () => {
      const res = await getRestaurantDetails();
      return res.data;
    },
    enabled: !!userId && !!orgId,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <ProfileStoreContext.Provider
      value={{ isLoading, isError, isFetching, restaurant, error }}
    >
      {children}
    </ProfileStoreContext.Provider>
  );
};

export const useProfileStore = () => {
  const ctx = useContext(ProfileStoreContext);
  if (!ctx) throw new Error("useProfileStore must be used inside ProfileStore");
  return ctx;
};
