import { SearchAPI } from "@/api/search.api";
import { Restaurant } from "@/types";

export interface SearchRestaurantResponse {
  message: string;
  filter: any;
  restaurants: Restaurant[];
}

export const searchRestaurants = async (
  filters: any = {}
): Promise<SearchRestaurantResponse> => {
  console.log("called");
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        const res = await SearchAPI.get("/", {
          params: {
            lat,
            lon,
            ...filters,
          },
        });

        resolve(res.data as SearchRestaurantResponse);
      },
      () => {
        resolve({
          message: "Request failed",
          filter: filters,
          restaurants: [],
        });
      }
    );
  });
};
