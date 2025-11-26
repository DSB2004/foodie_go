"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createOrganisations,
  IPROPS as CreateOrganisationDTO,
} from "@/actions/organisation/create.action";

import {
  disabledOrganisation,
  IPROPS as DisabledOrganisationDTO,
} from "@/actions/organisation/disable.action";
import { toast } from "sonner";
export function useCreateRestaurant() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: CreateOrganisationDTO) => {
      return await createOrganisations(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["organisations"] });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: (error) => {
      toast.error("Failed to create organisation");
    },
  });

  return mutation;
}

export function useDisableRestaurant({
  setOpen,
}: {
  setOpen: (val: boolean) => void;
}) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: DisabledOrganisationDTO) => {
      return await disabledOrganisation(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["organisations"] });
        queryClient.invalidateQueries({
          queryKey: ["organisation", res.orgId],
        });
        toast.success(res.message);
        setOpen(false);
      } else {
        toast.error(res.message);
      }
    },
    onError: (error) => {
      toast.error("Failed to disable organisation");
    },
  });

  return mutation;
}
