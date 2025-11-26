// restaurant.service.ts
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import * as microservices from '@nestjs/microservices';
import { Observable, firstValueFrom, catchError, throwError } from 'rxjs';

// 👇 Replace `any` with real interfaces (see below for generation tip)
interface GetRestaurantRequest {
  cuisine?: string;
  foodType?: string;
  lat?: string;
  lon?: string;
}

interface Address {
  address: string;
  city: string;
  lat: string;
  long: string;
  postalCode: string;
  state: string;
  country: string;
}
export interface Restaurant {
  id: string;
  name: string;
  cuisine?: string;
  foodType?: string;
  description?: string;
  address: Address;
  phoneNo: string;
  website?: string;
  alternativePhoneNo?: string;
  slug: true;
}

interface GetRestaurantResponse {
  restaurant: Restaurant;
}
// dto/restaurant-response.dto.ts

export interface Dish {
  id: string;
  name: string;
  description?: string | null;
  foodType: string; // from food_type
  category: string;
  price: number;
  isAvailable: boolean; // from is_available
  previewImg: string; // from preview_img
  restaurantId: string; // from restaurant_id
}

export interface SingleRestaurant {
  id: string;
  name: string;
  description?: string | null;
  cuisine?: string | null;
  foodType?: string | null; // from food_type
  phoneNo: string; // from phone_no
  alternativePhoneNo?: string | null; // from alternative_phone_no
  website?: string | null;
  address: Address;
  dishes: Dish[];
}

export interface RestaurantResponse {
  restaurant?: SingleRestaurant | null;
  message: string;
}
@Injectable()
export class RestaurantService implements OnModuleInit {
  private grpcService: {
    GetRestaurant: (
      data: GetRestaurantRequest,
    ) => Observable<GetRestaurantResponse>;
    GetRestaurants: (data: any) => Observable<any>;
    GetOneRestaurant: (data: { id: string }) => Observable<RestaurantResponse>;
  };

  constructor(
    @Inject('RESTAURANT_SERVICE')
    private readonly client: microservices.ClientGrpc,
  ) {}

  onModuleInit() {
    // ✅ Initialize gRPC service proxy after client is ready
    this.grpcService = this.client.getService('RestaurantService');
  }

  async getRestaurant(
    cuisine?: string,
    foodType?: string,
    lat?: string,
    lon?: string,
  ): Promise<Restaurant> {
    try {
      const response = await firstValueFrom(
        this.grpcService.GetRestaurants({ cuisine, foodType, lat, lon }).pipe(
          catchError((error) => {
            // Convert gRPC error to NestJS RpcException
            const status = error?.code || 13; // UNKNOWN
            const message = error?.details || 'Internal gRPC error';
            return throwError(
              () => new microservices.RpcException({ code: status, message }),
            );
          }),
        ),
      );

      return response;
    } catch (error) {
      if (error instanceof microservices.RpcException) throw error;
      throw new microservices.RpcException({
        code: 13,
        message: 'Failed to fetch restaurant',
      });
    }
  }

  async getOneRestaurant(id: string) {
    try {
      const response = await firstValueFrom(
        this.grpcService.GetOneRestaurant({ id }).pipe(
          catchError((error) => {
            // Convert gRPC error to NestJS RpcException
            const status = error?.code || 13; // UNKNOWN
            const message = error?.details || 'Internal gRPC error';
            return throwError(
              () => new microservices.RpcException({ code: status, message }),
            );
          }),
        ),
      );

      return response;
    } catch (error) {
      if (error instanceof microservices.RpcException) throw error;
      throw new microservices.RpcException({
        code: 13,
        message: 'Failed to fetch restaurant',
      });
    }
  }
}
