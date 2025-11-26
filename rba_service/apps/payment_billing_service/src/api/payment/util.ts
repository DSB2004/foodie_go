import { Injectable } from '@nestjs/common';
import {
  PricingRequest,
  PricingResponse,
  RestaurantRequest,
  RestaurantResponse,
  RestaurantServiceClient,
  UserServiceClient,
  UserRequest,
  UserResponse,
} from '@rba_service/protos';
import { Restaurant } from '@rba_service/restaurant';
import { User } from '@rba_service/user';

@Injectable()
export class PaymentUtil {
  constructor(
    private readonly restaurant: Restaurant,
    private readonly user: User,
  ) {}

  async getUser(props: UserRequest): Promise<UserResponse> {
    return await this.user.getUser(props);
  }

  async getRestaurant(props: RestaurantRequest): Promise<RestaurantResponse> {
    return await this.restaurant.getRestaurant(props);
  }
  async getPricing(props: PricingRequest): Promise<PricingResponse> {
    return await this.restaurant.getProduct(props);
  }
}
