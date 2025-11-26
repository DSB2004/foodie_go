"use client";

import { motion } from "framer-motion";
import { Clock, CheckCircle, XCircle, Package } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { OrderAPI } from "@/api/order.api";
import { useAuth } from "@clerk/clerk-react";

const statusConfig = {
  ORDER_DELIVERED: {
    icon: CheckCircle,
    color: "text-green-500",
    bg: "bg-green-500/10",
    label: "Delivered",
  },
  ORDER_READY: {
    icon: Clock,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    label: "Order Ready",
  },
  ACCEPTED_BY_RESTAURANT: {
    icon: Clock,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "In Progress",
  },
  CREATED: {
    icon: Clock,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "Pending",
  },
  CANCELLED_BY_RESTAURANT: {
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-500/10",
    label: "Cancelled",
  },
};

export default function Orders() {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await OrderAPI.get("/", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders(res.data.orders);
    } catch (err) {
      console.error("Error loading orders", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const formatDateTime = (d: string) => {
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl font-bold mb-8">My Orders</h1>

          {loading && (
            <div className="text-muted-foreground text-center py-10">
              Loading your orders...
            </div>
          )}

          {!loading && orders.length === 0 && (
            <div className="text-center text-muted-foreground py-10">
              No orders found.
            </div>
          )}

          <div className="space-y-4">
            {orders.map((order: any) => {
              const config =
                statusConfig[order.status as keyof typeof statusConfig] ??
                statusConfig.CREATED;

              const StatusIcon = config.icon;
              const time = formatDateTime(order.createdAt);

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-card rounded-2xl p-6 border hover:shadow-md transition-shadow"
                >
                  {/* HEADER */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-12 w-12 rounded-full ${config.bg} flex items-center justify-center`}
                      >
                        <Package className={`h-6 w-6 ${config.color}`} />
                      </div>

                      <div>
                        <h3 className="font-bold text-lg">
                          {order.restaurant?.name || "Restaurant"}
                        </h3>

                        <p className="text-sm text-muted-foreground">{time}</p>
                      </div>
                    </div>

                    <Badge
                      variant="outline"
                      className={`${config.bg} ${config.color} border-0`}
                    >
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {config.label}
                    </Badge>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => navigate(`/orders/${order.requestId}`)}
                    >
                      View Details
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
