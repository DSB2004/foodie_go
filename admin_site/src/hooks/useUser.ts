"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { update } from "@/actions/users/update.action";
import { toast } from "sonner";
export function useUpdate() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      return await update(data);
    },
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ["user"] });
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
    onError: (error) => {
      toast.error("Failed to update User");
    },
  });

  return mutation;
}
