"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  createUser,
  IPROPS as CreateUserIPROPS,
} from "@/actions/users/create.action";

import {
  updateUser,
  IPROPS as UpdateUserIPROPS,
} from "@/actions/users/update.action";

import {
  deleteUser,
  IPROPS as DeleteUserIPROPS,
} from "@/actions/users/delete.action";

import {
  toggleSuspend,
  IPROPS as ToggleSuspendIPROPS,
} from "@/actions/users/suspend.action";
import { SuspenseProps } from "react";

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: CreateUserIPROPS) => {
      return await createUser(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({
          queryKey: ["users"],
        });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: () => {
      toast.error("Failed to create user");
    },
  });

  return mutation;
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: UpdateUserIPROPS) => {
      return await updateUser(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({
          queryKey: ["users"],
        });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: () => {
      toast.error("Failed to update user");
    },
  });

  return mutation;
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: DeleteUserIPROPS) => {
      return await deleteUser(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({
          queryKey: ["users"],
        });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: () => {
      toast.error("Failed to delete user");
    },
  });

  return mutation;
};

export const useToggleSuspendUser = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: ToggleSuspendIPROPS) => {
      return await toggleSuspend(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({
          queryKey: ["users"],
        });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: () => {
      toast.error("Failed to update suspension status");
    },
  });

  return mutation;
};
