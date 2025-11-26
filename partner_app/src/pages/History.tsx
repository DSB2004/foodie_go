import { useEffect, useState } from "react";
// import { useOrders } from '@/contexts/OrderContext';
import { OrderCard } from "@/components/order/OrderCard";
import { Calendar, Package, TrendingUp, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { P } from "node_modules/framer-motion/dist/types.d-BJcRxCew";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import { OrderStatus, Order } from "@/app.type";
const History = () => {
  const [filter, setFilter] = useState<"all" | "delivered" | "cancelled">(
    "all"
  );
  const { getToken, isSignedIn } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setLoading] = useState(true);
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = await getToken();

      const res = await axios.get(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data.orders);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSignedIn) fetchOrders();
  }, [isSignedIn]);

  const deliveredOrders = orders.filter(
    (o) =>
      o.status === OrderStatus.ORDER_DELIVERED ||
      o.status === OrderStatus.ORDER_FINISHED
  );

  const cancelledOrders = orders.filter(
    (o) =>
      o.status === OrderStatus.USER_CANCELLED ||
      o.status === OrderStatus.DRIVER_CANCELLED ||
      o.status === OrderStatus.CANCELLED_BY_RESTAURANT
  );

  const filteredOrders =
    filter === "all"
      ? orders
      : filter === "delivered"
      ? deliveredOrders
      : cancelledOrders;

  return (
    <div className="min-h-screen pb-20 px-4 pt-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Order History
        </h1>
        <p className="text-sm text-muted-foreground">
          Track your completed deliveries
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              Total Deliveries
            </span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {deliveredOrders.length}
          </p>
        </div>

        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-success" />
            <span className="text-sm text-muted-foreground">Total Earned</span>
          </div>
          <p className="text-2xl font-bold text-success">${0}</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("all")}
          className={
            filter === "all" ? "bg-primary text-primary-foreground" : ""
          }
        >
          All Orders
        </Button>
        <Button
          variant={filter === "delivered" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("delivered")}
          className={
            filter === "delivered" ? "bg-success text-success-foreground" : ""
          }
        >
          Delivered
        </Button>
        <Button
          variant={filter === "cancelled" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("cancelled")}
          className={
            filter === "cancelled"
              ? "bg-destructive text-destructive-foreground"
              : ""
          }
        >
          Cancelled
        </Button>
      </div>

      {isLoading ? (
        <>
          <div className="py-3 flex items-center justify-center">
            <span className="text-xs text-muted-foreground">
              Loading Orders
            </span>
          </div>
        </>
      ) : (
        <>
          {filteredOrders.length > 0 ? (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-xl p-8 text-center">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No Orders Yet
              </h3>
              <p className="text-sm text-muted-foreground">
                Your completed deliveries will appear here
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default History;
