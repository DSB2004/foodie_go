"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useOrderSocket } from "@/provider/order.provider";
import { acceptOrder } from "@/actions/orders/accept.action";
import { rejectOrder } from "@/actions/orders/reject.action";
import { useRouter } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

interface IncomingOrderDialogProps {
  autoClose?: number;
}

type OrderItem = {
  id: string;
  name: string;
  qty: number;
  price: number;
};

interface IncomingOrderPayload {
  orderId: string;
  items: OrderItem[];
  total: number;
  requestId: string;
}

export default function IncomingOrderDialog({
  autoClose = 15000,
}: IncomingOrderDialogProps) {
  const { socket } = useOrderSocket();
  const [order, setOrder] = useState<IncomingOrderPayload | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!socket) return;

    const handler = (data: any) => {
      if (!data?.payload) return;

      const dish = data.payload.dish || [];
      const items = dish.map((d: any) => ({
        id: d.id,
        name: d.name,
        qty: d.quantity,
        price: d.price,
      }));

      const total = items.reduce(
        (sum: number, i: any) => sum + i.qty * i.price,
        0
      );

      setOrder({
        orderId: data.payload.requestId,
        items,
        total,
        requestId: data.payload.requestId,
      });

      if (autoClose) {
        setTimeout(() => setOrder(null), autoClose);
      }
    };

    socket.on("restaurant_order_placed", handler);

    return () => {
      socket.off("restaurant_order_placed", handler);
    };
  }, [socket, autoClose]);

  return (
    <AnimatePresence>
      {order && (
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 120 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="fixed bottom-6 right-6 z-[9999]"
        >
          <Card className="w-[380px] rounded-xl shadow-xl border backdrop-blur-lg supports-[backdrop-filter]:bg-background/80">
            {/* Header */}
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div>
                <CardTitle className="text-lg font-semibold">
                  New Order Received 🎉
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Order ID: <span className="font-medium">{order.orderId}</span>
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOrder(null)}
              >
                <X size={18} />
              </Button>
            </CardHeader>

            {/* Content */}
            <CardContent className="space-y-4 pt-2">
              <ScrollArea className="max-h-40 rounded-md border p-3 bg-muted">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between py-1 border-b last:border-0 text-sm"
                  >
                    <span>{item.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      x{item.qty}
                    </Badge>
                  </div>
                ))}
              </ScrollArea>

              {/* Total */}
              <div className="flex justify-between font-semibold text-base">
                <span>Total:</span>
                <span>₹{order.total}</span>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2 w-full">
                <Button
                  onClick={() => router.push(`/orders/${order.requestId}`)}
                  className="flex-1 w-full"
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
