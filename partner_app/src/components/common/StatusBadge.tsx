import { cn } from "@/lib/utils";
import { Order } from "@/app.type";
// import { OrderStatus } from "@/app.type";

export enum OrderStatus {
  CREATED = "CREATED",
  ACCEPTED_BY_RESTAURANT = "ACCEPTED_BY_RESTAURANT",
  CANCELLED_BY_RESTAURANT = "CANCELLED_BY_RESTAURANT",
  ORDER_READY = "ORDER_READY",
  USER_CANCELLED = "USER_CANCELLED",
  DRIVER_CANCELLED = "DRIVER_CANCELLED",
  ORDER_PICKED = "ORDER_PICKED",
  ORDER_VERIFIED = "ORDER_VERIFIED",
  ORDER_DELIVERED = "ORDER_DELIVERED",
  ORDER_FINISHED = "ORDER_FINISHED",
}

interface StatusBadgeProps {
  status: Order["status"];
  className?: string;
}

const statusConfig: Record<OrderStatus, { label: string; className: string }> =
  {
    [OrderStatus.CREATED]: {
      label: "New Order",
      className: "bg-primary/20 text-primary border-primary/30",
    },
    [OrderStatus.ACCEPTED_BY_RESTAURANT]: {
      label: "Accepted",
      className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    },
    [OrderStatus.ORDER_READY]: {
      label: "Order Ready",
      className: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    },
    [OrderStatus.ORDER_PICKED]: {
      label: "Picked Up",
      className: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    },
    [OrderStatus.ORDER_VERIFIED]: {
      label: "Verified",
      className: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    },
    [OrderStatus.ORDER_DELIVERED]: {
      label: "Delivered",
      className: "bg-success/20 text-success border-success/30",
    },
    [OrderStatus.ORDER_FINISHED]: {
      label: "Completed",
      className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    },

    // Cancellation
    [OrderStatus.CANCELLED_BY_RESTAURANT]: {
      label: "Cancelled by Restaurant",
      className: "bg-destructive/20 text-destructive border-destructive/30",
    },
    [OrderStatus.USER_CANCELLED]: {
      label: "Cancelled by User",
      className: "bg-destructive/20 text-destructive border-destructive/30",
    },
    [OrderStatus.DRIVER_CANCELLED]: {
      label: "Cancelled by Driver",
      className: "bg-destructive/20 text-destructive border-destructive/30",
    },
  };

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex absolute top-2 right-2 items-center px-3 py-1 rounded-full text-xs font-semibold border",
        config?.className,
        className
      )}
    >
      {config.label}
    </span>
  );
};
