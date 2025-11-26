"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@clerk/nextjs";

import {
  createAccount,
  IPROPS as CreateAccountIPROPS,
} from "@/actions/restaurant/create.action";

import {
  updateAccount,
  IPROPS as UpdateAccountIPROPS,
} from "@/actions/restaurant/update.action";

import {
  updateBankDetails,
  IPROPS as UpdateBankDetailsIPROPS,
} from "@/actions/restaurant/bank-details.action";

import {
  toggleStatus,
  IPROPS as ActivationIPROPS,
} from "@/actions/restaurant/activation.action";


export const useProfileCreate = () => {
  const queryClient = useQueryClient();
  const { userId, orgId } = useAuth();

  const mutation = useMutation({
    mutationFn: async (data: CreateAccountIPROPS) => {
      return await createAccount({ ...data });
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["profile", userId, orgId] });
        toast.success(res.message || "Profile created successfully");
      } else {
        toast.error(res.message || "Failed to create profile");
      }
    },
    onError: () => {
      toast.error("An error occurred while creating profile");
    },
  });

  return mutation;
};


export const useProfileUpdate = () => {
  const queryClient = useQueryClient();
  const { userId, orgId } = useAuth();

  const mutation = useMutation({
    mutationFn: async (data: UpdateAccountIPROPS) => {
      return await updateAccount({ ...data });
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["profile", userId, orgId] });
        toast.success(res.message || "Profile updated successfully");
      } else {
        toast.error(res.message || "Failed to update profile");
      }
    },
    onError: () => {
      toast.error("An error occurred while updating profile");
    },
  });

  return mutation;
};

export const useBankDetailsUpdate = () => {
  const queryClient = useQueryClient();
  const { userId, orgId } = useAuth();

  const mutation = useMutation({
    mutationFn: async (data: UpdateBankDetailsIPROPS) => {
      return await updateBankDetails({ ...data });
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["profile", userId, orgId] });
        toast.success(res.message || "Bank details updated successfully");
      } else {
        toast.error(res.message || "Failed to update bank details");
      }
    },
    onError: () => {
      toast.error("An error occurred while updating bank details");
    },
  });

  return mutation;
};

export const useProfileActivation = () => {
  const queryClient = useQueryClient();
  const { userId, orgId } = useAuth();

  const mutation = useMutation({
    mutationFn: async (data: ActivationIPROPS) => {
      return await toggleStatus({ ...data });
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({
          queryKey: ["profile", userId, orgId],
        });
        toast.success(res.message || "Profile status updated");
      } else {
        toast.error(res.message || "Failed to update status");
      }
    },
    onError: () => {
      toast.error("An error occurred while updating profile status");
    },
  });

  return mutation;
};
