import {
  RestaurantServiceClient,
  PricingRequest,
  PricingResponse,
  RestaurantResponse,
  RestaurantRequest,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class Restaurant {
  private client: RestaurantServiceClient;
  constructor() {
    this.client = new RestaurantServiceClient(
      process.env.RESTAURANT_SERVICE_URL as string,
      credentials.createInsecure()
    );
  }

  async getProduct(props: PricingRequest): Promise<PricingResponse> {
    return new Promise((resolve, reject) => {
      this.client.getPricing(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting product details:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }

  async getRestaurant(props: RestaurantRequest): Promise<RestaurantResponse> {
    return new Promise((resolve, reject) => {
      this.client.getRestaurant(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting restaurant details:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
