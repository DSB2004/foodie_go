import { MapPin, Clock, DollarSign, Phone, Package } from "lucide-react";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Order } from "@/app.type";

interface OrderCardProps {
  order: Order;
  onAccept?: (orderId: string) => void;
  showActions?: boolean;
}

export const OrderCard = ({ order }: OrderCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      className="glass-card rounded-xl p-4 space-y-4 active:opacity-90 pb-4 relative"
      onClick={() => navigate(`/orders/${order.requestId}`)}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-muted-foreground">
            Order Id #{order.requestId}
          </h3>
        </div>
      </div>

      <div className="flex items-start justify-between ">
        <div className="flex items-center justify-between gap-5">
          <h3 className="font-semibold text-muted-foreground">Item Count</h3>
          <span>{order.products.length}</span>
        </div>
      </div>
      <StatusBadge status={order.status} />
    </div>
  );
};
