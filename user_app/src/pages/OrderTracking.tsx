"use client";
import { useOrderSocket } from "@/provider/order.provider";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Clock, Package, Bike, Home } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { OrderAPI } from "@/api/order.api";
import { useAuth } from "@clerk/clerk-react";
import { Check } from "lucide-react";
import { Partner, Payment, Status } from "@/types";
import { toast } from "sonner";
const stageMap: any = {
  CREATED: 0,
  ACCEPTED_BY_RESTAURANT: 1,
  ORDER_READY: 2,
  ORDER_PICKED: 3,
  ORDER_DELIVERED: 4,
};

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState<any>();
  const [partner, setPartner] = useState<Partner>(null);
  const [isVerified, setVerified] = useState(false);
  const [payment, setPayment] = useState<Payment>(null);
  const [isLoading, setLoading] = useState(true);
  const { getToken } = useAuth();
  const { socket } = useOrderSocket();

  const trackingStages = [
    { label: "Order Placed", icon: Package },
    { label: "Accepted by Restaurant", icon: CheckCircle },
    { label: "Order Ready", icon: Clock },
    { label: "Out for Delivery", icon: Bike },
    { label: "Delivered", icon: Home },
  ];

  const fetchOrder = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await OrderAPI.get(`/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrder(res.data.order);
      setPartner(res.data.order.partner);
      console.log(res.data.order.payment);
      setPayment(res.data.order.payment);
      setVerified(res.data.order.verification.verifiedByUser);
    } catch (err) {
      console.error("Failed loading order", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, []);

  useEffect(() => {
    if (!socket) return;

    const handleOrderUpdate = (data: any) => {
      const { type, payload } = data;
      console.log(payload);
      if (!payload?.requestId || payload.requestId !== order?.requestId) return;

      const statusMap: Record<string, string> = {
        order_ready: "ORDER_READY",
        order_picked: "ORDER_PICKED",
        order_delivered: "ORDER_DELIVERED",
        driver_accepted: "ACCEPTED_BY_DRIVER",
        restaurant_accepted: "ACCEPTED_BY_RESTAURANT",
        restaurant_rejected: "REJECTED_BY_RESTAURANT",
        restaurant_cancelled: "CANCELLED_BY_RESTAURANT",
        order_verified: "ORDER_VERIFIED",
        payment_verified: "PAYMENT_VERIFY",
      };

      const newStatus = statusMap[type];
      console.log(newStatus);
      if (!newStatus) return;
      if (newStatus === "ORDER_VERIFIED") {
        setVerified(true);
        toast.info("Order has been verified");
      } else if (newStatus === "ACCEPTED_BY_DRIVER") {
        toast.info("Partner has been assigned to your Order");
        setPartner(payload.partner);
      } else if (newStatus === "PAYMENT_VERIFY") {
        setPayment((prev) => {
          return { ...prev, status: Status.STATUS_SUCCESSFUL };
        });
      } else {
        setOrder((prev: any) => ({
          ...prev,
          status: newStatus,
        }));
      }
    };

    socket.on("order_update", handleOrderUpdate);
    return () => {
      socket.off("order_update", handleOrderUpdate);
    };
  }, [socket, order]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        Order Not Found
      </div>
    );
  }

  const currentStage = stageMap[order.status] ?? 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* LEFT: Tracking UI */}
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
            <p className="text-muted-foreground mb-8">Order ID: #{order.id}</p>

            <div className="bg-card rounded-2xl p-8 border">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
                <div
                  className="absolute left-6 top-0 w-0.5 bg-primary transition-all duration-700"
                  style={{
                    height: `${
                      (currentStage / (trackingStages.length - 1)) * 100
                    }%`,
                  }}
                />

                <div className="space-y-10 relative">
                  {trackingStages.map((stage, index) => {
                    const Icon = stage.icon;
                    const isCompleted = index <= currentStage;
                    const isCurrent = index === currentStage;

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4"
                      >
                        <div
                          className={`h-12 w-12 rounded-full flex items-center justify-center border-2
                          ${
                            isCompleted
                              ? "bg-primary border-primary text-primary-foreground"
                              : "bg-background border-border text-muted-foreground"
                          }
                          ${isCurrent ? "ring-4 ring-primary/20" : ""}
                        `}
                        >
                          <Icon className="h-6 w-6" />
                        </div>

                        <div className="pt-1">
                          <h3
                            className={`font-semibold ${
                              isCompleted
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {stage.label}
                          </h3>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Order Info */}
          <div className="space-y-6">
            {/* Restaurant */}
            <div className="bg-card rounded-2xl p-6 border">
              <h3 className="font-bold text-lg mb-3">Restaurant</h3>
              <p className="font-semibold">{order.restaurant.name}</p>
              <p className="text-sm text-muted-foreground">
                {order.restaurant.address.address}
              </p>
              <p className="text-sm mt-2">📞 {order.restaurant.phoneNo}</p>
            </div>

            {/* PARTNER CARD */}
            <div className="bg-card rounded-2xl p-6 border">
              {partner ? (
                <>
                  <h3 className="font-bold text-lg mb-3">Partner</h3>
                  <p className="font-semibold text-sm mb-2 ">{partner.name}</p>
                  <p className="text-sm mb-5">📞 {partner.phone}</p>

                  <p className="text-xs text-muted-foreground">
                    Vehicle Information
                  </p>
                  <div className="flex gap-2 my-2 items-center">
                    <img
                      className="h-10"
                      src="https://imgs.search.brave.com/06Mohz0bNWQlPPsKLjtbR9Ox4MwIXXYVjddxzeCOVO0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudHJhY3Rvcmp1/bmN0aW9uLmNvbS9t/YXR0ZV9BWElTX0dS/RVlfNV9lYWNhNjFm/NGMzLnBuZz9mb3Jt/YXQ9d2VicA"
                      alt=""
                    />
                    <div>
                      <p className="text-xs">{partner.vehicle.vehicleType}</p>
                      <p className="text-xs text-muted-foreground">
                        {partner.vehicle.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {partner.vehicle.vehicleNumber}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-10 text-center">
                  <span className="text-sm font-medium flex justify-center gap-2 items-center text-muted-foreground">
                    <motion.div
                      initial={{ rotate: 0 }}
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 1,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full"
                    />
                    Searching partner for your order...
                  </span>
                </div>
              )}
            </div>

            <div className="bg-card rounded-2xl p-6 border">
              {!payment ? (
                <div className="py-10 items-center flex justify-center">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="animate-spin w-5 h-5" />
                    <span>Loading payment details...</span>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-bold text-lg mb-4">Payment Details</h3>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Amount</span>
                      <span>₹{payment.amount.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span>₹{payment.tax.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Platform Fee
                      </span>
                      <span>₹{payment.platformFee.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Partner Fee</span>
                      <span>₹{payment.partnerFee.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tip</span>
                      <span>
                        {payment.tip > 0
                          ? `₹${payment.tip.toFixed(2)}`
                          : "No tip added"}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Promo Code</span>
                      <span>
                        {payment.promoCodeId
                          ? payment.promoCodeId
                          : "No promo applied"}
                      </span>
                    </div>

                    <div className="flex justify-between pt-3 border-t font-semibold text-base">
                      <span>Total Payable</span>
                      <span>₹{payment.total.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between pt-1">
                      <span className="text-muted-foreground">
                        Payment Method
                      </span>
                      <span className="uppercase">{payment.paymentMethod}</span>
                    </div>

                    <div className="flex justify-between pt-1">
                      <span className="text-muted-foreground">Status</span>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          payment.status === "SUCCESSFUL"
                            ? "bg-green-500/20 text-green-500"
                            : payment.status === "UNDER_VERIFICATION"
                            ? "bg-yellow-500/20 text-yellow-600"
                            : payment.status === "FAILED"
                            ? "bg-red-500/20 text-red-500"
                            : "bg-blue-500/20 text-blue-500"
                        }`}
                      >
                        {payment.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="bg-card rounded-2xl p-6 border">
              <div className="relative">
                {isVerified && (
                  <>
                    <div className="w-5  absolute -left-2 -top-2 flex items-center justify-center h-5 bg-green-600 rounded-full">
                      <Check size={16} className="text-white"></Check>
                    </div>
                  </>
                )}
                <h3 className="font-bold text-lg mb-3">Order Verification</h3>
              </div>
              <p className="font-semibold">{order.verification.otp}</p>
            </div>
            {/* Order Items */}
            <div className="bg-card rounded-2xl p-6 border">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>

              <div className="space-y-4">
                {order.products.map((p: any) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between border-b pb-3"
                  >
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ₹{p.price}
                      </p>
                    </div>

                    <span className="text-sm font-semibold">x{p.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
