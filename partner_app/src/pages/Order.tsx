import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone, Package, DollarSign } from "lucide-react";
import { StatusBadge } from "@/components/common/StatusBadge";
import { MapWidget } from "@/components/order/MapWidget";
import { OrderStatusTimeline } from "@/components/order/OrderStatusTimeline";
import { OTPVerification } from "@/components/order/OTPVerification";
import { toast } from "sonner";
import { useAuth } from "@clerk/clerk-react";
import { useOrderSocket } from "@/provider/order.provider";
import axios from "axios";
import { OrderDetails, OrderStatus, Payment } from "@/app.type";

const Order = () => {
  const navigate = useNavigate();
  const { socket } = useOrderSocket();
  const { id } = useParams();
  const { getToken, isSignedIn } = useAuth();
  const [amountReceived, setAmountReceived] = useState<number | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [isProcessing, setProcessing] = useState(false);
  const [restaurantOtpVerified, setRestaurantOtpVerified] = useState(false);
  const [customerOtpVerified, setCustomerOtpVerified] = useState(false);
  const [paymentVerified, setPaymentVerified] = useState(false);
  const fetchOrders = async (id: string) => {
    try {
      setLoading(true);
      const token = await getToken();
      const res = await axios.get(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const order = res.data.order as OrderDetails;
      setOrder(order);
      setRestaurantOtpVerified(
        order.order.orderVerification.verifiedByRestaurant
      );
      setCustomerOtpVerified(order.order.orderVerification.verifiedByUser);
      setPayment(order.payment);
      setPaymentVerified(order.payment.verified);
    } catch (err) {
      toast.error("Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSignedIn) fetchOrders(id!);
  }, [isSignedIn, id]);

  useEffect(() => {
    if (!socket) return;

    socket.on("parter_order_update", (payload: any) => {
      console.log("[ORDER READY] Payload", payload);
      if (payload.payload.order.requestId === order?.order.requestId) {
        setOrder((prev) => {
          const { order, ...rest } = prev;
          return {
            ...rest,
            order: { ...order, status: OrderStatus.ORDER_READY },
          };
        });
      }
    });

    return () => {
      socket.off("parter_order_update");
    };
  }, [socket, order]);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-muted-foreground text-sm">Loading order…</span>
      </div>
    );

  if (!order)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-xl p-8 text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Order Not Found
          </h3>
          <Button onClick={() => navigate("/")} className="mt-4">
            Go to Home
          </Button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen pb-20 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2 relative">
        <Button size="icon" variant="ghost" onClick={() => navigate("/")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Order Details</h1>
          <p className="text-sm text-muted-foreground">
            Order #{order.order.requestId}
          </p>
        </div>
        <StatusBadge status={order.order.status} />
      </div>

      {/* Map */}
      <MapWidget
        restaurantAddress={order.pickup.address.address}
        deliveryAddress={order.dropoff.address.address}
        distance=""
      />

      {/* Timeline */}
      <OrderStatusTimeline
        restaurantVerified={restaurantOtpVerified}
        userVerified={customerOtpVerified}
        status={order.order.status as OrderStatus}
      />

      {/* Restaurant OTP Verify */}
      {order.order.status === OrderStatus.ORDER_READY &&
        !restaurantOtpVerified && (
          <OTPVerification
            title="Restaurant Pickup OTP"
            description="Enter the OTP provided by the restaurant"
            onVerify={async (otp: string) => {
              try {
                const token = await getToken();
                await axios.post(
                  `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/orders/${
                    order.order.requestId
                  }/restaurant/verify`,
                  { otp },
                  {
                    headers: {
                      Authorization: `Bearer ${token}`,
                    },
                  }
                );
                setRestaurantOtpVerified(true);
                toast.success("Restaurant OTP verified!");
              } catch {
                toast.error("Invalid OTP, try again");
              }
            }}
            isVerified={restaurantOtpVerified}
          />
        )}

      {/* Customer OTP Verify */}
      {order.order.status === OrderStatus.ORDER_PICKED &&
        !customerOtpVerified && (
          <OTPVerification
            title="Customer Delivery OTP"
            description="Enter the OTP provided by the customer"
            onVerify={async (otp: string) => {
              try {
                const token = await getToken();
                await axios.post(
                  `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/orders/${
                    order.order.requestId
                  }/user/verify`,
                  { otp },
                  {
                    headers: {
                      Authorization: `Bearer ${token}`,
                    },
                  }
                );
                setCustomerOtpVerified(true);
                toast.success("Delivery OTP verified!");
              } catch {
                toast.error("Invalid OTP, try again");
              }
            }}
            isVerified={customerOtpVerified}
          />
        )}
      {order.order.status === OrderStatus.ORDER_READY &&
        restaurantOtpVerified && (
          <>
            <Button
              disabled={isProcessing}
              className="w-full"
              onClick={async () => {
                try {
                  setProcessing(true);
                  const token = await getToken();
                  await axios.post(
                    `${
                      import.meta.env.VITE_PUBLIC_BACKEND_URL
                    }/orders/pickedup`,
                    { requestId: order.order.requestId },
                    {
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    }
                  );
                  setOrder((prev) => {
                    const { order, ...rest } = prev;
                    return {
                      ...rest,
                      order: { ...order, status: OrderStatus.ORDER_PICKED },
                    };
                  });
                  toast.success("Order Picked!");
                } catch {
                  toast.error("Failed to pick order");
                } finally {
                  setProcessing(false);
                }
              }}
            >
              Mark Order Picked
            </Button>
          </>
        )}

      {/* Manual Cash Payment Verification */}
      {order.order.status === OrderStatus.ORDER_PICKED &&
        customerOtpVerified &&
        !paymentVerified && (
          <div className="glass-card rounded-xl p-4 space-y-3 border border-yellow-400">
            <h3 className="font-semibold text-lg text-foreground flex items-center gap-2">
              Verify Cash Payment
            </h3>
            <p className="text-sm text-muted-foreground">
              Ask the customer to pay the bill and enter the amount paid to
              confirm.
            </p>

            <input
              type="number"
              required
              placeholder="Enter amount received"
              className="w-full rounded-lg border px-3 py-2 bg-background"
              onChange={(e) => setAmountReceived(Number(e.target.value))}
            />

            <Button
              disabled={isProcessing || !amountReceived}
              onClick={async () => {
                try {
                  setProcessing(true);
                  const token = await getToken();
                  const res = await axios.post(
                    `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/orders/${
                      order.order.requestId
                    }/payment/verify`,
                    {
                      amountPaid: amountReceived,
                    },
                    {
                      headers: { Authorization: `Bearer ${token}` },
                    }
                  );

                  if (res.status !== 200 && res.status !== 201) {
                    toast.error("Failed to verify payment");
                  } else {
                    toast.success("Payment verified!");
                    setPaymentVerified(true);
                  }
                } catch {
                  toast.error("Failed to verify payment");
                } finally {
                  setProcessing(false);
                }
              }}
              className="w-full bg-yellow-500 hover:bg-yellow-600"
            >
              Verify Payment
            </Button>
          </div>
        )}

      {order.order.status === OrderStatus.ORDER_PICKED &&
        customerOtpVerified &&
        paymentVerified && (
          <>
            <Button
              className="w-full"
              disabled={isProcessing}
              onClick={async () => {
                try {
                  setProcessing(true);
                  const token = await getToken();
                  await axios.post(
                    `${
                      import.meta.env.VITE_PUBLIC_BACKEND_URL
                    }/orders/delivered`,
                    { requestId: order.order.requestId },
                    {
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    }
                  );
                  setOrder((prev) => {
                    const { order, ...rest } = prev;
                    return {
                      ...rest,
                      order: { ...order, status: OrderStatus.ORDER_DELIVERED },
                    };
                  });
                  toast.success("Order Delivered!");
                } catch {
                  toast.error("Failed to deliver order");
                } finally {
                  setProcessing(false);
                }
              }}
            >
              Mark Order Delivered
            </Button>
          </>
        )}
      {/* Pickup */}
      <div className="glass-card rounded-xl p-4 space-y-2">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          Pickup Location
        </h3>
        <p className="font-medium">{order.pickup.name}</p>
        <p className="text-sm text-muted-foreground">
          {order.pickup.address.address}
        </p>
        <div className="flex items-center gap-2 mt-2 text-sm">
          <Phone className="w-4 h-4 text-primary" />
          <a href={`tel:${order.pickup.phoneNo}`} className="text-primary">
            {order.pickup.phoneNo}
          </a>
        </div>
      </div>

      {/* Delivery */}
      <div className="glass-card rounded-xl p-4 space-y-2">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Delivery Location
        </h3>
        <p className="font-medium">{order.dropoff.name}</p>
        <p className="text-sm text-muted-foreground">
          {order.dropoff.address.address}
        </p>
        <div className="flex items-center gap-2 mt-2 text-sm">
          <Phone className="w-4 h-4 text-primary" />
          <a href={`tel:${order.dropoff.phone}`} className="text-primary">
            {order.dropoff.phone}
          </a>
        </div>
      </div>

      {/* Items */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <h3 className="font-semibold text-foreground">Order Items</h3>
        {order.products.map((p) => (
          <div key={p.id} className="flex justify-between text-sm">
            <span>
              {p.quantity}× {p.name}
            </span>
            <span>₹{p.price * (p.quantity ?? 1)}</span>
          </div>
        ))}
      </div>

      {/* Payment */}
      <div className="glass-card rounded-xl p-4 space-y-2">
        <h3 className="font-semibold flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-success" />
          Payment Summary
        </h3>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>₹{payment.amount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Delivery Charge</span>
          <span>₹{payment.partnerFee}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Platform Fee</span>
          <span>₹{payment.platformFee}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tip</span>
          <span>₹{payment.tip}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tax</span>
          <span>₹{payment.tax}</span>
        </div>
        <div className="border-t border-border pt-2 flex justify-between font-semibold">
          <span>Total Payable</span>
          <span>₹{payment.total}</span>
        </div>
      </div>
    </div>
  );
};

export default Order;
