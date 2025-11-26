import { Check, Circle, Package, CheckCircle2, Bike } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrderStatus } from "@/app.type"; // adjust import if enum separate
import { useEffect, useMemo, useState } from "react";

interface OrderStatusTimelineProps {
  status: OrderStatus;
  restaurantVerified: boolean;
  userVerified: boolean;
}

const statusSteps = [
  {
    key: OrderStatus.CREATED,
    label: "Order Placed",
    icon: Package,
  },
  {
    key: OrderStatus.ORDER_READY,
    label: "Order Ready for Pickup",
    icon: CheckCircle2,
  },
  {
    key: OrderStatus.RESTAURANT_VERIFIED,
    label: "Restaurant OTP Verified",
    icon: CheckCircle2,
  },
  {
    key: OrderStatus.ORDER_PICKED,
    label: "Order Picked by Driver",
    icon: Bike,
  },
  {
    key: OrderStatus.USER_VERIFIED,
    label: "User OTP Verified",
    icon: CheckCircle2,
  },
  {
    key: OrderStatus.ORDER_DELIVERED,
    label: "Order Delivery Done",
    icon: CheckCircle2,
  },
];

export const OrderStatusTimeline = ({
  status,
  restaurantVerified,
  userVerified,
}: OrderStatusTimelineProps) => {
  const [computedStatus, set] = useState<OrderStatus>(status);
  useEffect(() => {
    if (restaurantVerified && status === OrderStatus.ORDER_READY) {
      set(OrderStatus.RESTAURANT_VERIFIED);
    } else if (userVerified && status === OrderStatus.ORDER_PICKED) {
      set(OrderStatus.USER_VERIFIED);
    } else {
      set(status);
    }
  }, [status, restaurantVerified, userVerified]);

  const idx = useMemo(() => {
    return statusSteps.findIndex((step) => step.key === computedStatus);
  }, [computedStatus]);
  const currentStepIndex = idx === -1 ? 0 : idx;

  return (
    <div className="glass-card rounded-xl p-4">
      <h3 className="font-semibold text-foreground mb-4">Order Progress</h3>
      <div className="relative">
        {/* background line */}
        <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-border" />
        {/* progress line */}
        <div
          className="absolute left-4 top-8 w-0.5 bg-primary transition-all duration-500"
          style={{
            height:
              currentStepIndex >= 0
                ? `${(currentStepIndex / (statusSteps.length - 1)) * 100}%`
                : "0%",
          }}
        />

        <div className="space-y-6 overflow-hidden">
          {statusSteps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <div key={step.key} className="flex items-center gap-4 relative">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all",
                    isCompleted
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border-2 border-border"
                  )}
                >
                  {isCompleted ? (
                    <Icon className="w-4 h-4" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>

                <div className="flex-1">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      isCompleted ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {step.label}
                  </p>
                  {isCurrent && (
                    <p className="text-xs text-primary mt-0.5">In Progress</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
