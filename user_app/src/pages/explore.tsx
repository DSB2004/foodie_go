import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CUISINES, Cuisine } from "@/static/cuisine";
import { useRestaurant } from "@/hooks/useRestaurant";
import { useAuthStore } from "@/store/authStore";

const foodTypes = [
  { key: "VEG", label: "Veg" },
  { key: "NON_VEG", label: "Non-Veg" },
  { key: "VEGAN", label: "Vegan" },
];

const Explore = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { getRestaurants, loading, error } = useRestaurant();

  // Convert comma-separated query -> array
  const cuisineFromQuery = searchParams.get("cuisine")
    ? searchParams.get("cuisine")!.split(",")
    : [];

  const foodTypeFromQuery = searchParams.get("foodType")
    ? searchParams.get("foodType")!.split(",")
    : [];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] =
    useState<string[]>(cuisineFromQuery);
  const [selectedFoodType, setSelectedFoodType] =
    useState<string[]>(foodTypeFromQuery);

  const [restaurants, setRestaurants] = useState([]);

  // ---- USER & ADDRESS ---- //
  const { user } = useAuthStore();
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );
  const [profileLoaded, setProfileLoaded] = useState(false);

  useEffect(() => {
    if (user !== undefined) {
      const defaultAddress = user?.addresses?.find((a) => a.isDefault);
      setSelectedAddressId(
        defaultAddress?.id || user?.addresses?.[0]?.id || null
      );
      setProfileLoaded(true);
    }
  }, [user]);

  const selectedAddress = user?.addresses?.find(
    (a) => a.id === selectedAddressId
  );

  useEffect(() => {
    if (!profileLoaded) return;
    console.log(selectedCuisine, selectedFoodType);
    const fetchData = async () => {
      const data = await getRestaurants(
        // @ts-ignore
        selectedCuisine.length > 0
          ? selectedCuisine.map((ele) => ele.trim())
          : undefined,
        selectedFoodType.length > 0
          ? selectedFoodType.map((ele) => ele.trim())
          : undefined,
        selectedAddress?.lat,
        selectedAddress?.lon
      );

      if (data?.restaurants) setRestaurants(data.restaurants);
      else setRestaurants([]);
    };

    fetchData();
  }, [selectedCuisine, selectedFoodType, selectedAddress, profileLoaded]);

  // Update state when URL changes
  useEffect(() => {
    if (cuisineFromQuery) setSelectedCuisine(cuisineFromQuery);
    if (foodTypeFromQuery) setSelectedFoodType(foodTypeFromQuery);
  }, [searchParams]);

  // -------- FILTER HANDLERS ---------- //

  const updateSearchParams = (cuisineArr: string[], foodArr: string[]) => {
    const params = new URLSearchParams();
    cuisineArr.forEach((c) => params.append("cuisine", c.trim()));
    foodArr.forEach((f) => params.append("foodType", f.trim()));
    setSearchParams(params);
  };

  const handleCuisineFilter = (cuisine: string) => {
    let updated = [...selectedCuisine];

    if (updated.includes(cuisine)) {
      updated = updated.filter((c) => c !== cuisine);
    } else {
      updated.push(cuisine);
    }

    setSelectedCuisine(updated);
    updateSearchParams(updated, selectedFoodType);
  };

  const handleFoodTypeFilter = (foodType: string) => {
    let updated = [...selectedFoodType];

    if (updated.includes(foodType)) {
      updated = updated.filter((f) => f !== foodType);
    } else {
      updated.push(foodType);
    }

    setSelectedFoodType(updated);
    updateSearchParams(selectedCuisine, updated);
  };

  const handleClearFilters = () => {
    setSearchParams({});
    setSelectedCuisine([]);
    setSelectedFoodType([]);
    setSearchQuery("");
  };

  const getHeading = () => {
    if (selectedCuisine.length > 0 && selectedFoodType.length > 0)
      return `Filtered Restaurants`;
    if (selectedCuisine.length > 0)
      return `${selectedCuisine.join(", ")} Restaurants`;
    if (selectedFoodType.length > 0)
      return `${selectedFoodType.join(", ")} Restaurants`;
    return "Explore Restaurants";
  };

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* ---------------------------------- */}
          {/* ADDRESS SELECTOR */}
          {/* ---------------------------------- */}
          {user && user.addresses?.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1">
                <MapPin className="h-4 w-4" /> Delivering to
              </p>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {user.addresses.map((address) => (
                  <Button
                    key={address.id}
                    variant={
                      selectedAddressId === address.id ? "default" : "outline"
                    }
                    onClick={() => setSelectedAddressId(address.id)}
                    className="whitespace-nowrap text-sm"
                  >
                    {address.label} • {address.city}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* ---------------------------------- */}
          {/* HEADER */}
          {/* ---------------------------------- */}
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {getHeading()}
              </h1>
              <p className="text-muted-foreground mb-8">
                Discover amazing restaurants near you
              </p>
            </div>

            {(selectedCuisine.length > 0 || selectedFoodType.length > 0) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="gap-1 mt-2"
              >
                <X className="h-4 w-4" />
                Clear Filters
              </Button>
            )}
          </div>

          {/* ---------------------------------- */}
          {/* CUISINE FILTER */}
          {/* ---------------------------------- */}
          <div className="mb-4">
            <p className="text-sm font-semibold text-foreground mb-2">
              Cuisine
            </p>

            <div className="flex gap-2 flex-wrap">
              {CUISINES.map((cuisine) => (
                <Button
                  key={cuisine.key}
                  variant={
                    selectedCuisine.includes(cuisine.key)
                      ? "default"
                      : "outline"
                  }
                  onClick={() => handleCuisineFilter(cuisine.key)}
                >
                  {cuisine.label}
                </Button>
              ))}
            </div>
          </div>

          {/* ---------------------------------- */}
          {/* FOOD TYPE FILTER */}
          {/* ---------------------------------- */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-foreground mb-2">
              Food Type
            </p>

            <div className="flex gap-2 flex-wrap">
              {foodTypes.map((foodType) => (
                <Button
                  key={foodType.key}
                  variant={
                    selectedFoodType.includes(foodType.key)
                      ? "default"
                      : "outline"
                  }
                  onClick={() => handleFoodTypeFilter(foodType.key)}
                >
                  {foodType.label}
                </Button>
              ))}
            </div>
          </div>

          {!loading && !error && (
            <p className="text-sm text-muted-foreground mb-6">
              {filteredRestaurants.length} restaurants found
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card
                  className="overflow-hidden cursor-pointer hover:shadow-lg"
                  onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={restaurant.previewImg}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-semibold">{restaurant.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {restaurant.cuisine?.join(", ")}
                    </p>

                    <div className="text-xs flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {restaurant.address?.city}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {!loading && filteredRestaurants.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No restaurants found
              </p>
              <p className="text-sm text-muted-foreground">
                Try adjusting your filters
              </p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Explore;
