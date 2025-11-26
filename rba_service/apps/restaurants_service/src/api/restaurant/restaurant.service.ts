import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/lib/prisma';
import {
  ActivateRestaurantDto,
  BankDetailsDto,
  CreateRestaurantDto,
} from './restaurant.dto';
import { DecodedRestaurantTokenType } from '@rba_service/types';
import { ElasticService } from 'src/elastic/elastic.service';
import { HttpException, HttpStatus } from '@nestjs/common';

@Injectable()
export class RestaurantService {
  constructor(private readonly es: ElasticService) {}
  // kafka event function
  async initAccount(data: {
    name: string;
    orgId: string;
    slug: string;
    adminId: string;
    adminName: string;
    adminEmail: string;
  }) {
    try {
      const restaurant = await db.restaurant.create({
        data: {
          slug: data.slug,
          orgId: data.orgId,
          name: data.name,
        },
      });
      await db.restaurantUser.create({
        data: {
          userId: data.adminId,
          name: data.adminName,
          email: data.adminEmail,
          restaurantId: data.orgId,
          role: 'org:admin',
        },
      });
      return restaurant;
    } catch (error) {
      console.error('[CREATE RESTAURANT] ', error.message);
    }
  }
  async disable({ id }: { id: string }) {
    try {
      const restaurant = await db.restaurant.findUnique({
        where: {
          orgId: id,
        },
      });
      if (!restaurant) {
        console.warn('[DISABLE RESTAURANT] Restaurant not found');
        return;
      }
      await db.restaurant.update({
        where: { orgId: id },
        data: { isDisabled: !restaurant.isDisabled },
      });
      return restaurant;
    } catch (error) {
      console.error('[DISABLE RESTAURANT] ', error.message);
    }
  }

  //   normal service function

  async getAccount({ user }: { user: DecodedRestaurantTokenType; id: string }) {
    console.log(user);
    const restaurant = await db.restaurant.findUnique({
      where: {
        orgId: user.restaurantId,
      },
    });
    if (!restaurant)
      throw new NotFoundException({ message: 'Restaurant not found' });
    const address = await db.address.findUnique({
      where: {
        restaurantId: restaurant?.id,
      },
    });

    const accountExistOnElastic = await this.es.getDocument(
      'restaurant',
      restaurant.id,
    );

    return {
      message: 'Restaurant details',
      restaurant: { ...restaurant, address },
      bankDetailsExist:
        !!restaurant.BankName &&
        !!restaurant.IFSC_code &&
        !!restaurant.account_number,
      accountExist: !!accountExistOnElastic,
    };
  }
  async createAccount({
    data,
    user,
  }: {
    data: CreateRestaurantDto;
    user: DecodedRestaurantTokenType;
  }) {
    try {
      const existingRestaurant = await db.restaurant.findUnique({
        where: { orgId: user.restaurantId },
        include: { address: true },
      });

      if (!existingRestaurant) {
        throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
      }

      const restaurant = await db.restaurant.update({
        where: { orgId: user.restaurantId },
        data: {
          name: data.name,
          description: data.description,
          cuisines: data.cuisines,
          foodTypes: data.foodTypes,
          previewImg: data.previewImg,
          keywords: data.keywords,
          phoneNo: data.phoneNo,
          website: data.website,
          alternativePhoneNo: data.alternativePhoneNo,
          address: existingRestaurant.address
            ? {
                update: {
                  address: data.address,
                  postalCode: data.postalCode,
                  city: data.city,
                  state: data.state,
                  country: 'India',
                  lat: data.lat,
                  long: data.lon,
                },
              }
            : {
                create: {
                  address: data.address,
                  postalCode: data.postalCode,
                  city: data.city,
                  state: data.state,
                  country: 'India',
                  lat: data.lat,
                  long: data.lon,
                },
              },
        },
        include: {
          address: true,
        },
      });

      // Index in ElasticSearch
      await this.es.indexDocument('restaurant', restaurant.id, {
        name: restaurant.name,
        orgId: restaurant.orgId,
        cuisines: restaurant.cuisines,
        description: restaurant.description,
        foodTypes: restaurant.foodTypes,
        previewImg: restaurant.previewImg,
        keywords: restaurant.keywords,
        phoneNo: restaurant.phoneNo,
        website: restaurant.website,
        alternativePhoneNo: restaurant.alternativePhoneNo,
        location:
          restaurant.address?.lat && restaurant.address?.long
            ? {
                lat: restaurant.address.lat,
                lon: restaurant.address.long,
              }
            : undefined,
        address: restaurant.address?.address,
        isActive: restaurant.isActive ?? true,
        createdAt: new Date().toISOString(),
      });

      return { restaurant, message: 'Restaurant account updated' };
    } catch (error) {
      console.error('[ERROR]', error);
      throw new HttpException(
        'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async toggleActive({
    user,
    data,
  }: {
    id: string;
    user: DecodedRestaurantTokenType;
    data: ActivateRestaurantDto;
  }) {
    try {
      const res = await db.restaurant.findUnique({
        where: { orgId: user.restaurantId },
      });
      if (!res)
        throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
      if (res.orgId !== user.restaurantId) {
        throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
      }
      const restaurant = await db.restaurant.update({
        where: { orgId: user.restaurantId },
        data: {
          isActive: data.isActive,
        },
      });
      return { restaurant, message: 'Status updated successfully' };
    } catch (error) {
      console.log('[ERROR]', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async bankDetails(user: DecodedRestaurantTokenType, data: BankDetailsDto) {
    try {
      const res = await db.restaurant.findUnique({
        where: { orgId: user.restaurantId },
      });
      if (!res)
        throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
      if (res.orgId !== user.restaurantId)
        throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);

      const updated = await db.restaurant.update({
        where: {
          orgId: user.restaurantId,
        },
        data: {
          BankName: data.bankName,
          IFSC_code: data.IFSC_code,
          account_number: data.accountNumber,
        },
      });
      return updated;
    } catch (error) {
      console.log('[ERROR]', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
