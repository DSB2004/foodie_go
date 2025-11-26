import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, useAsyncError } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useRestaurant } from "@/hooks/useRestaurant";
import { useAuth } from "@clerk/clerk-react";
import { useCart } from "@/provider/cart.provider";

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      Loading...
    </div>
  );
}
function Error() {
  return (
    <div className="min-h-screen flex items-center justify-center text-red-500">
      Error loading restaurant
    </div>
  );
}

export default function Restaurant() {
  const { id } = useParams<{ id: string }>();
  const { getRestaurantById, loading, error } = useRestaurant();
  const [restaurantData, setRestaurantData] = useState<any>(null);
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    const fetchRestaurant = async () => {
      if (!id) return;
      const data = await getRestaurantById(id);
      if (data?.restaurant) setRestaurantData(data.restaurant);
      if (data?.dishes) setDishes(data.dishes);
    };
    fetchRestaurant();
  }, [id]);

  if (loading) return <Loading />;
  if (error || !restaurantData) return <Error />;


  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      <div className="container mx-auto px-4 py-8 pt-24">
        {/* Restaurant Header & Menu */}
        <RestaurantHeader restaurantData={restaurantData} />
        <Menu dishes={dishes} restaurantId={id} />
      </div>
    </div>
  );
}

function RestaurantHeader({ restaurantData }: { restaurantData: any }) {
  return (
    <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
      <img
        src={restaurantData.previewImg || "/placeholder.svg"}
        alt={restaurantData.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-6 left-6 text-white">
        <h1 className="text-4xl font-bold mb-2">{restaurantData.name}</h1>
        <p className="text-sm mb-3 max-w-2xl">{restaurantData.description}</p>
        <div className="flex items-center gap-4 text-sm flex-wrap">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            {restaurantData.cuisine}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {restaurantData.foodType}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {restaurantData.address.city}, {restaurantData.address.state}
          </span>
        </div>
      </div>
    </div>
  );
}

import { Plus, Minus } from "lucide-react";
function Menu({ dishes, restaurantId }: any) {
  const { cart, addOrUpdateItem } = useCart();
  const { isSignedIn } = useAuth();
  const navigate = useNavigate();
  if (!dishes || dishes.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-2xl border">
        No dishes available
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {dishes.map((dish: any) => {
        const quantity = cart[dish.id]?.quantity || 0;

        return (
          <motion.div
            key={dish.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-card rounded-2xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow"
          >
            <img
              src={dish.previewImg || "/placeholder.svg"}
              alt={dish.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-semibold text-lg">{dish.name}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                  {dish.foodType}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-1">
                {dish.category}
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                {dish.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xl font-bold">₹{dish.price}</span>

                {quantity > 0 ? (
                  <div className="flex items-center gap-3">
                    <button
                      className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
                      onClick={() =>
                        addOrUpdateItem(
                          {
                            ...dish,
                            quantity: quantity - 1,
                            dishId: dish.id,
                            singlePrice: dish.price,
                            totalPrice: dish.price * quantity,
                          },
                          -1
                        )
                      }
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-semibold w-8 text-center">
                      {quantity}
                    </span>
                    <button
                      className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90"
                      onClick={() =>
                        addOrUpdateItem(
                          {
                            ...dish,
                            quantity: quantity + 1,
                            dishId: dish.id,
                            singlePrice: dish.price,
                            totalPrice: dish.price * (quantity + 1),
                          },
                          1
                        )
                      }
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (isSignedIn) {
                        addOrUpdateItem(
                          {
                            ...dish,
                            quantity: 1,
                            dishId: dish.id,
                            singlePrice: dish.price,
                            totalPrice: dish.price,
                          },
                          1
                        );
                      } else {
                        navigate(`/auth?redirect=/restaurant/${restaurantId}`);
                      }
                    }}
                    disabled={!dish.isAvailable}
                    className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {dish.isAvailable ? "Add" : "N/A"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
