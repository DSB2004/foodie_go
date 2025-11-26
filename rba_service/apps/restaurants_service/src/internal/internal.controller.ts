import { Controller, Injectable } from '@nestjs/common';
import {
  PricingRequest,
  PricingResponse,
  RestaurantResponse,
} from '@rba_service/protos';
import { db } from 'src/lib/prisma';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class InternalController {
  @GrpcMethod('RestaurantService', 'GetRestaurant')
  async getRestaurantDetails({
    id,
  }: {
    id: string;
  }): Promise<RestaurantResponse> {
    try {
      const restaurant = await db.restaurant.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          description: true,
          phoneNo: true,
          alternativePhoneNo: true,
          address: {
            select: {
              address: true,
              city: true,
              long: true,
              lat: true,
              postalCode: true,
              state: true,
              country: true,
            },
          },
        },
      });
      if (!restaurant || !restaurant.address || restaurant.address === null) {
        return { message: 'Restaurant details not found' };
      }
      return {
        message: 'Error finding restaurant info',
        // @ts-ignore
        restaurant: {
          ...restaurant,
          description: restaurant.description || undefined,
          alternativePhoneNo: restaurant.alternativePhoneNo || undefined,
          address: restaurant.address || undefined,
        },
      };
    } catch (err) {
      return { message: 'Error finding restaurant info' };
    }
  }
  @GrpcMethod('RestaurantService', 'GetPricing')
  async getPricingDetails({
    products,
  }: PricingRequest): Promise<PricingResponse> {
    try {
      const dishes = await db.dish.findMany({
        where: {
          id: { in: products.map((p) => p.id) },
        },
        select: {
          id: true,
          name: true,
          description: true,
          previewImg: true,
          createdAt: true,
          updatedAt: true,
          restaurantId: true,
          price: true,
          category: true,
          foodType: true,
          isAvailable: true,
        },
      });

      const productPricing = dishes.map((ele) => {
        return {
          ...ele,
          price: parseFloat(ele.price.toString()),
          description: ele.description ?? '',
          createdAt: ele.createdAt.toDateString(),
          updatedAt: ele.updatedAt.toDateString(),
        };
      });

      // console.log('[INTERNAL SERVICE] Product List ', productPricing);

      return { message: 'product pricing list', productPricing };
    } catch (err) {
      console.log(err);
      return { message: 'failed to get details', productPricing: [] };
    }
  }
}
