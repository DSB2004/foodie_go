"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPartner,
  IPROPS as CreatePartnerDTO,
} from "@/actions/partner/create.action";

import {
  disabledPartner,
  IPROPS as DisabledPartnerDTO,
} from "@/actions/partner/disable.action";
import { toast } from "sonner";
export function useCreatePartner() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: CreatePartnerDTO) => {
      return await createPartner(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["partner"] });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: (error) => {
      toast.error("Failed to create partner");
    },
  });

  return mutation;
}

export function useDisablePartner({
  setOpen,
}: {
  setOpen: (val: boolean) => void;
}) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: DisabledPartnerDTO) => {
      return await disabledPartner(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["partner"] });
        queryClient.invalidateQueries({
          queryKey: ["partner", res.partnerId],
        });
        toast.success(res.message);
        setOpen(false);
      } else {
        toast.error(res.message);
      }
    },
    onError: (error) => {
      toast.error("Failed to disable partner");
    },
  });

  return mutation;
}
