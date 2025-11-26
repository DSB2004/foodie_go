import { DollarSign, Package, TrendingUp, Bell } from "lucide-react";
import { StatsCard } from "@/components/common/StatsCard";
const Home = () => {
  const stats = {
    todayEarnings: 124.5,
    todayDeliveries: 8,
    weeklyEarnings: 892.3,
  };

  return (
    <div className="min-h-screen pb-20 px-4 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back, Driver! 👋
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatsCard
          icon={DollarSign}
          label="Today's Earnings"
          value={`$${stats.todayEarnings.toFixed(2)}`}
          trend={{ value: "+12%", isPositive: true }}
        />
        <StatsCard
          icon={Package}
          label="Today's Deliveries"
          value={stats.todayDeliveries}
          trend={{ value: "+3", isPositive: true }}
        />
      </div>

      <div className="mb-6">
        <StatsCard
          icon={TrendingUp}
          label="This Week"
          value={`$${stats.weeklyEarnings.toFixed(2)}`}
          trend={{ value: "+18%", isPositive: true }}
        />
      </div>

      {/* Active Order */}
      {/* {activeOrder && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">
            Active Order
          </h2>
          <OrderCard order={activeOrder} />
        </div>
      )} */}

      {/* Pending Orders */}
      {/* {pendingOrders.length > 0 && (
        <div className="space-y-4">
          {pendingOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAccept={acceptOrder}
              showActions
            />
          ))}
        </div>
      )} */}

      {/* {pendingOrders.length === 0 && !activeOrder && (
        <div className="glass-card rounded-xl p-8 text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No Active Orders
          </h3>
          <p className="text-sm text-muted-foreground">
            New delivery requests will appear here
          </p>
        </div>
      )} */}
    </div>
  );
};

export default Home;
