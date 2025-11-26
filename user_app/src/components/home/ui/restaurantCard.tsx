import { Restaurant } from "@/types";

import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
export function RestaurantCard(restaurant: Restaurant) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      key={restaurant.id}
      className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.previewImg}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-card-foreground mb-2">
          {restaurant.name}
        </h3>

        <div className="flex items-center gap-2">
          {restaurant.cuisines.map((ele, i) => {
            return (
              <Badge key={i} className="text-sm">
                {ele.split("_").join(" ")}
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function RestaurantCardLoader() {
  return <>Loading...</>;
}
