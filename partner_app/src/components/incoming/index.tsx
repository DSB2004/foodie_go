"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useOrderSocket } from "@/provider/order.provider";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { OrderDetails } from "@/app.type";
interface IncomingOrderDialogProps {
  autoClose?: number;
}

interface IncomingOrder {
  order: {
    id: string;
    status: string;
    userId: string;
    requestId: string;
    partnerId: string;
    products: {
      productId: string;
      quantity: number;
    }[];
    orderVerification: {
      restaurantOtp: "123456";
      userOtp: "123456";
      verifiedByRestaurant: false;
      verifiedByUser: false;
    };
    restaurantId: string;
    createdAt: string;
    addressId: string;
  };
  pickup: {
    id: string;
    name: string;
    description: string;
    phoneNo: string;
    alternativePhoneNo: string;
    address: {
      address: string;
      city: string;
      lat: string;
      long: string;
      postalCode: string;
      state: string;
      country: string;
    };
  };
  dropoff: {
    id: string;
    name: string;
    phone: string;
    profileImg: string;
    address: {
      label: string;
      lat: string;
      lon: string;
      landmark: string;
      postalCode: string;
      address: string;
      city: string;
      state: string;
      country: string;
    };
    altPhone: [];
  };
  products: {
    id: string;
    name: string;
    description: string;
    previewImg: string;
    createdAt: string;
    updatedAt: string;
    restaurantId: string;
    price: number;
    category: string;
    foodType: string;
    isAvailable: boolean;
    quantity: number;
  }[];

  message: string;
}

export default function IncomingOrderDialog({
  autoClose = 20000,
}: IncomingOrderDialogProps) {
  const { socket } = useOrderSocket();
  const navigate = useNavigate();

  const [orderData, setOrderData] = useState<IncomingOrder | null>(null);
  const [loading, setLoading] = useState("");

  // SOCKET LISTENER
  useEffect(() => {
    if (!socket) return;

    const handler = (payload: any) => {
      console.log(payload);
      if (!payload?.payload.order) return;

      setOrderData(payload.payload);

      if (autoClose) {
        setTimeout(() => setOrderData(null), autoClose);
      }
    };

    socket.on("partner_order_assigned", handler);

    return () => {
      socket.off("partner_order_assigned", handler);
    };
  }, [socket, autoClose]);

  return (
    <AnimatePresence>
      {orderData && (
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 120 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="fixed bottom-6 right-6 z-[9999]"
        >
          <Card className="w-[380px] rounded-xl shadow-xl border backdrop-blur-lg supports-[backdrop-filter]:bg-background/80">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div>
                <CardTitle className="text-lg font-semibold">
                  🚨 New Delivery Order
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Order ID:{" "}
                  <span className="font-medium">{orderData.order.id}</span>
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOrderData(null)}
              >
                <X size={18} />
              </Button>
            </CardHeader>

            <CardContent className="space-y-4 pt-2">
              {/* Pickup */}
              <div className="text-sm">
                <p className="font-semibold">📍 Pickup</p>
                <p>
                  {orderData.pickup.name} — {orderData.pickup.phoneNo}
                </p>
                <p className="text-muted-foreground text-xs">
                  {orderData.pickup.address.address},{" "}
                  {orderData.pickup.address.city}
                </p>
              </div>

              {/* Drop off */}
              <div className="text-sm">
                <p className="font-semibold">🎯 Drop-off</p>
                <p>
                  {orderData.dropoff.name} — {orderData.dropoff.phone}
                </p>
                <p className="text-muted-foreground text-xs">
                  {orderData.dropoff.address.address},{" "}
                  {orderData.dropoff.address.city}
                </p>
              </div>

              {/* Items */}
              <ScrollArea className="max-h-40 rounded-md border p-3 bg-muted">
                {orderData.order.products.map((item: any, idx: number) => {
                  const product = orderData.products.find(
                    (p: any) => p.id === item.productId
                  );

                  return (
                    <div
                      key={idx}
                      className="flex justify-between py-1 border-b last:border-0 text-sm"
                    >
                      <span>{product?.name ?? "Unknown Item"}</span>
                      <Badge variant="secondary" className="text-xs">
                        x{item.quantity}
                      </Badge>
                    </div>
                  );
                })}
              </ScrollArea>

              {/* Total */}
              <div className="flex justify-between font-semibold text-base pt-1">
                <span>Total:</span>
                <span>
                  ₹
                  {orderData.order.products.reduce((sum: number, p: any) => {
                    const product = orderData.products.find(
                      (it: any) => it.id === p.productId
                    );
                    return sum + (product?.price ?? 0) * p.quantity;
                  }, 0)}
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={() =>
                    navigate(`/orders/${orderData.order.requestId}`)
                  }
                  disabled={loading === "accept"}
                  className=""
                >
                  View Order
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
