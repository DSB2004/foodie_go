import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DollarSign,
  Loader2,
  Plus,
  Power,
  PowerOff,
  Utensils,
} from "lucide-react";
import { addDish, updateDishState } from "@/actions/dish";
import { useParams, useRouter } from "next/navigation";
export type Dish = {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  foodType: string;
  isAvailable: boolean;
};
interface DishesCardProps {
  dishes: Dish[];
  setError: (value: React.SetStateAction<string>) => void;
  setSubmitting: (value: React.SetStateAction<boolean>) => void;
  submitting: boolean;
  loadRestaurantData: () => void;
  role: "MANAGER" | "WORKER" | "ADMIN";
}
const categoryOptions = [
  "STARTER",
  "MAIN_COURSE",
  "DESSERT",
  "BEVERAGE",
  "APPETIZER",
  "SALAD",
  "SOUP",
  "SIDE_DISH",
];
const foodTypeOptions = ["VEG", "NON_VEG", "VEGAN"];

const DishesCard: React.FC<DishesCardProps> = ({
  dishes,
  loadRestaurantData,
  setError,
  setSubmitting,
  submitting,
  role,
}) => {
  const [dishForm, setDishForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "STARTER",
    foodType: "VEG",
  });
  const [showDishDialog, setShowDishDialog] = useState(false);
  const params = useParams();
  const restaurantId = params.id as string;

  const handleToggleDishAvailability = async (
    dishId: string,
    currentStatus: boolean
  ) => {
    try {
      setError("");
      console.log("Toggle Dish Availability:", {
        dishId,
        isAvailable: !currentStatus,
      });
      const res = await updateDishState(dishId, !currentStatus);
      if (res.status === 200 || res.status === 201) {
        loadRestaurantData();
      } else {
        setError(res.message);
      }
      // Update local state optimistically
      //   if (dishes) {
      //     const updatedDishes = dishes.map((dish) =>
      //       dish.restaurantId === dishId
      //         ? { ...dish, isAvailable: !currentStatus }
      //         : dish
      //     );
      //     setData({ ...dishes, dishes: updatedDishes });
      //   }
    } catch (err: any) {
      setError(err.message || "Failed to update dish availability");
    }
  };
  const handleAddDish = async () => {
    if (!dishForm.name || !dishForm.price) {
      setError("Please fill in all required fields");
      return;
    }
    if (role !== "ADMIN") {
      setError("Only admin can add dishes");
      return;
    }
    try {
      setSubmitting(true);
      setError("");
      const res = await addDish(
        restaurantId,
        dishForm.name,
        dishForm.description,
        parseFloat(dishForm.price),
        dishForm.category,
        dishForm.foodType
      );
      if (res.status == 200 || res.status == 201) {
        loadRestaurantData();
      } else {
        setError(res.message);
      }
      setShowDishDialog(false);
      setDishForm({
        name: "",
        description: "",
        price: "",
        category: "STARTER",
        foodType: "VEG",
      });
    } catch (err: any) {
      setError(err.message || "Failed to add dish");
    } finally {
      setSubmitting(false);
    }
  };
  const router = useRouter();
  return (
    <div>
      {" "}
      <Card className="border-yellow-200">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-yellow-700 flex items-center gap-2">
              <Utensils className="w-5 h-5" />
              Dishes ({dishes.length})
            </CardTitle>
            {role == "ADMIN" && (
              <Button
                onClick={() => setShowDishDialog(true)}
                className="bg-yellow-500 hover:bg-yellow-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Dish
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {dishes.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No dishes added yet
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dishes.map((dish, idx) => (
                <div
                  key={idx}
                  className="border border-yellow-100 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4
                      className="font-semibold text-gray-800 hover:underline cursor-pointer"
                      onClick={() => {
                        router.push(`/dish/${dish.id}`);
                      }}
                    >
                      {dish.name}
                    </h4>
                    <button
                      onClick={() =>
                        handleToggleDishAvailability(dish.id, dish.isAvailable)
                      }
                      className={`p-1 rounded-full transition-colors ${
                        dish.isAvailable
                          ? "hover:bg-green-100"
                          : "hover:bg-red-100"
                      }`}
                      title={
                        dish.isAvailable
                          ? "Mark as unavailable"
                          : "Mark as available"
                      }
                    >
                      {dish.isAvailable ? (
                        <Power className="w-5 h-5 text-green-500" />
                      ) : (
                        <PowerOff className="w-5 h-5 text-red-500" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {dish.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-yellow-600">
                      ₹{dish.price}
                    </span>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {dish.category}
                      </span>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          dish.foodType === "VEG"
                            ? "bg-green-100 text-green-700"
                            : dish.foodType === "VEGAN"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {dish.foodType}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-yellow-100">
                    <span
                      className={`text-xs font-medium ${
                        dish.isAvailable ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {dish.isAvailable ? "● Available" : "● Unavailable"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>{" "}
      <Dialog open={showDishDialog} onOpenChange={setShowDishDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Dish</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Dish Name *
              </label>
              <input
                type="text"
                value={dishForm.name}
                onChange={(e) =>
                  setDishForm({ ...dishForm, name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Margherita Pizza"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Description *
              </label>
              <textarea
                value={dishForm.description}
                onChange={(e) =>
                  setDishForm({ ...dishForm, description: e.target.value })
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Fresh mozzarella and basil..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Price (₹) *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  step="0.01"
                  value={dishForm.price}
                  onChange={(e) =>
                    setDishForm({ ...dishForm, price: e.target.value })
                  }
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="350"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Category *
                </label>
                <select
                  value={dishForm.category}
                  onChange={(e) =>
                    setDishForm({ ...dishForm, category: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Food Type *
                </label>
                <select
                  value={dishForm.foodType}
                  onChange={(e) =>
                    setDishForm({ ...dishForm, foodType: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  {foodTypeOptions.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowDishDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddDish}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  "Add Dish"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DishesCard;
