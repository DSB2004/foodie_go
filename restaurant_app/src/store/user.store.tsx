"use client";

import React, { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/actions/user/get.action";
import { User } from "@/types/verification";
import { useAuth } from "@clerk/nextjs";
interface UserStoreInterface {
  isFetching: boolean;
  isError: boolean;
  isLoading: boolean;
  user: User;
  error: Error | null;
}

const UserStoreContext = createContext<UserStoreInterface | null>(null);

export const UserStore = ({ children }: { children: React.ReactNode }) => {
  const { userId } = useAuth();
  const {
    isFetching,
    isError,
    isLoading,
    data: user,
    error,
  } = useQuery<User | null>({
    queryKey: ["user", userId],

    queryFn: async () => {
      const res = await getUser();
      console.log(res);
      return res;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  return (
    <UserStoreContext.Provider
      // @ts-ignore
      value={{ isLoading, isError, isFetching, user, error }}
    >
      {children}
    </UserStoreContext.Provider>
  );
};

export const useUserStore = () => {
  const ctx = useContext(UserStoreContext);
  if (!ctx) throw new Error("useUserStore must be used inside UserStore");
  return ctx;
};
