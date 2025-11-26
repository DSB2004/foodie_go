import { useState } from "react";
import axios from "axios";
import { Cuisine } from "@/static/cuisine";

export function useRestaurant() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getRestaurants = async (
    cuisine?: Cuisine,
    foodType?: string,
    lat?: string,
    lon?: string
  ) => {
    try {
      setLoading(true);
      setError(null);

      const params: Record<string, string> = {};
      if (cuisine) params.cuisine = cuisine;
      if (foodType) params.foodType = foodType;
      if (lat) params.lat = lat;
      if (lon) params.lon = lon;
      const response = await axios.get(
        `${import.meta.env.VITE_PUBLIC_SEARCH_URL}/restaurants`,
        {
          params: { cuisine, foodType, lat, lon },
          paramsSerializer: (params) => {
            const searchParams = new URLSearchParams();

            if (Array.isArray(params.cuisine)) {
              params.cuisine.forEach((c) => searchParams.append("cuisine", c));
            } else if (params.cuisine) {
              searchParams.append("cuisine", params.cuisine);
            }

            if (params.foodType)
              searchParams.append("foodType", params.foodType);
            if (params.lat) searchParams.append("lat", params.lat);
            if (params.lon) searchParams.append("lon", params.lon);

            return searchParams.toString();
          },
        }
      );
      setLoading(false);
      return response.data;
    } catch (error) {
      setError("Failed to fetch restaurants");
      setLoading(false);
      return null;
    }
  };

  const getRestaurantById = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `${import.meta.env.VITE_PUBLIC_SEARCH_URL}/restaurants/${id}`
      );
      setLoading(false);
      return response.data;
    } catch (error) {
      setError("Failed to fetch restaurant");
      setLoading(false);
      return null;
    }
  };

  return { getRestaurants, getRestaurantById, loading, error };
}
