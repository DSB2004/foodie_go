"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { acceptOrder } from "@/actions/orders/accept.action";
import { rejectOrder } from "@/actions/orders/reject.action";
import { markOrderReady } from "@/actions/orders/ready.action";
import { OrderStatus } from "@/types/order";

export const useOrder = () => {
  const queryClient = useQueryClient();

  const updateOrderStatus = (requestId: string, status: OrderStatus) => {
    queryClient.setQueryData(["order", requestId], (prev: any) => {
      if (!prev) return prev;
      return { ...prev, status };
    });
  };

  const acceptMutation = useMutation({
    mutationFn: ({ requestId }: { requestId: string }) =>
      acceptOrder({ requestId }),

    onSuccess: (data, variables) => {
      if (data.success) {
        updateOrderStatus(
          variables.requestId,
          OrderStatus.ACCEPTED_BY_RESTAURANT
        );
      }
    },
  });

  const rejectMutation = useMutation({
    mutationFn: ({ requestId }: { requestId: string }) =>
      rejectOrder({ requestId }),

    onSuccess: (data, variables) => {
      if (data.success) {
        updateOrderStatus(
          variables.requestId,
          OrderStatus.CANCELLED_BY_RESTAURANT
        );
      }
    },
  });

  const readyMutation = useMutation({
    mutationFn: ({ requestId }: { requestId: string }) =>
      markOrderReady({ requestId }),

    onSuccess: (data, variables) => {
      if (data.success) {
        updateOrderStatus(variables.requestId, OrderStatus.ORDER_READY);
      }
    },
  });

  return { acceptMutation, rejectMutation, readyMutation };
};
