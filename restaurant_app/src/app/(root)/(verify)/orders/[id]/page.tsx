"use client";

import React, { useEffect, useState } from "react";
import { useOrderStore } from "@/store/order.store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "@/types/order";
import { useOrder } from "@/hooks/useOrder";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { useOrderSocket } from "@/provider/order.provider";
import { toast } from "sonner";
export default function Page() {
  const router = useRouter();
  const { data, isLoading, isFetching } = useOrderStore();

  const { acceptMutation, rejectMutation, readyMutation } = useOrder();
  const [isVerified, setVerified] = useState(false);

  const formatDate = (d: string) => {
    const date = new Date(d);

    const day = date.getDate();
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";

    const formatted =
      date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }) + ` ${suffix}`;

    return formatted.replace(
      /(\w+)\s(\d+),/,
      (_, month, dayNum) => `${month} ${dayNum}${suffix},`
    );
  };

  const handleAccept = () => {
    acceptMutation.mutate(
      { requestId },
      {
        onSuccess: () => {
          router.refresh();
        },
      }
    );
  };

  const handleReject = () => {
    rejectMutation.mutate({ requestId });
  };

  const handleReady = () => {
    readyMutation.mutate(
      { requestId },
      {
        onSuccess: () => {
          router.refresh();
        },
      }
    );
  };
  const { socket } = useOrderSocket();
  useEffect(() => {
    if (!socket || !data) return;

    const handler = (dt: any) => {
      if (!dt?.payload) return;
      const requestId = dt.payload.requestId;
      if (data.requestId !== requestId) return;
      setVerified(true);
      toast.info("Order has been verified");
    };

    socket.on("order_verified", handler);

    return () => {
      socket.off("order_verified", handler);
    };
  }, [socket, data]);

  useEffect(() => {
    if (!data) return;
    setVerified(data.verification.restaurantVerified);
  }, [data]);

  if (isLoading || isFetching || !data) {
    return (
      <div className="flex justify-center items-center min-h-screen text-muted-foreground">
        Loading order details
      </div>
    );
  }
  const totalAmount = data.products.reduce(
    (acc: number, p: any) => acc + p.price * p.quantity,
    0
  );

  const { id, requestId, status, createdAt, products } = data;
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="relative">
          {isVerified && (
            <>
              <div className="w-5  absolute -left-2 -top-2 flex items-center justify-center h-5 bg-green-600 rounded-full">
                <Check size={16}></Check>
              </div>
            </>
          )}
          <h1 className="text-2xl font-bold">Order Details</h1>
        </div>

        {status === OrderStatus.CREATED && (
          <div className="flex gap-3">
            <Button
              size="lg"
              className="rounded-2xl px-6"
              onClick={handleAccept}
              disabled={isFetching}
            >
              {acceptMutation.isPending ? "Accepting..." : "Accept"}
            </Button>

            <Button
              size="lg"
              variant="destructive"
              className="rounded-2xl px-6"
              onClick={handleReject}
              disabled={isFetching}
            >
              {rejectMutation.isPending ? "Rejecting..." : "Reject"}
            </Button>
          </div>
        )}

        {status === OrderStatus.ACCEPTED_BY_RESTAURANT && (
          <Button
            size="lg"
            
            className="rounded-2xl px-6 bg-blue-600 hover:bg-blue-700"
            onClick={handleReady}
            disabled={isFetching}
          >
            {readyMutation.isPending ? "Marking..." : "Mark as Ready"}
          </Button>
        )}

        {status === OrderStatus.CANCELLED_BY_RESTAURANT && (
          <Badge className="px-4 py-2 text-base bg-green-600 text-white rounded-2xl">
            Cancelled
          </Badge>
        )}
        {status === OrderStatus.ORDER_READY && (
          <Badge className="px-4 py-2 text-base bg-green-600 text-white rounded-2xl">
            Marked Ready
          </Badge>
        )}
      </div>

      <Card className="shadow-md rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Order Information
          </CardTitle>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="space-y-1">
            <p className="text-muted-foreground">Order OTP</p>
            <p className="font-medium">{data.verification.otp}</p>
          </div>

          <div className="space-y-1">
            <p className="text-muted-foreground">Request ID</p>
            <p className="font-medium">{requestId}</p>
          </div>

          <div className="space-y-1">
            <p className="text-muted-foreground">Total Amount</p>
            <p className="font-medium text-primary">₹{totalAmount}</p>
          </div>

          <div className="space-y-1">
            <p className="text-muted-foreground">Created At</p>
            <p className="font-medium">{formatDate(createdAt.toString())}</p>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-semibold mb-3">Ordered Products</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {products.map((prod: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="rounded-2xl overflow-hidden shadow">
                <CardContent className="p-4 flex gap-4">
                  <img
                    src={prod.previewImg}
                    alt={prod.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />

                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-lg">{prod.name}</p>

                    <Badge className="bg-gray-100 text-black">
                      {prod.category}
                    </Badge>

                    <p className="text-sm text-muted-foreground">
                      Qty: {prod.quantity}
                    </p>

                    <p className="font-medium text-primary">₹{prod.price}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
