import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import {
  AvailablityDto,
  CreateDishDto,
  DishDTO,
  UpdateDishDto,
} from './dish.dto';
import { DecodedRestaurantTokenType } from '@rba_service/types';
import { db } from 'src/lib/prisma';
import { ElasticService } from 'src/elastic/elastic.service';

@Injectable()
export class DishService {
  constructor(private readonly es: ElasticService) {}
  async listDishes({
    user,
    page = 1,
    limit = 10,
    search,
  }: {
    user: DecodedRestaurantTokenType;
    page?: number;
    limit?: number;
    search?: string;
  }) {
    try {
      const restaurant = await db.restaurant.findUnique({
        where: { orgId: user.restaurantId },
      });

      if (!restaurant) {
        throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
      }
      const where: any = {
        restaurantId: restaurant.id,
      };

      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ];
      }

      const [items, total] = await Promise.all([
        db.dish.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { createdAt: 'desc' },
        }),
        db.dish.count({ where }),
      ]);

      const totalPages = Math.ceil(total / limit);

      return {
        dishes: items,
        page,
        limit,
        total,
        totalPages,
        prev: page === 1 ? null : page - 1,
        next: page < totalPages ? page + 1 : null,
        message: 'Listed dishes',
      };
    } catch (error) {
      console.log('[ERROR]', error);
      throw new HttpException(
        'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create({
    data,
    user,
  }: {
    data: CreateDishDto;
    user: DecodedRestaurantTokenType;
  }) {
    const restaurant = await db.restaurant.findUnique({
      where: { orgId: user.restaurantId },
    });

    if (!restaurant) {
      throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
    }
    if (restaurant.orgId !== user.restaurantId) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }

    const dish = await db.dish.create({
      data: {
        ...data,
        previewImg: data.previewImg ?? '',
        restaurantId: restaurant.id,
        isAvailable: true,
      },
    });

    await this.es.indexDocument('dishes', dish.id, {
      restaurantId: dish.restaurantId,
      name: dish.name,
      description: dish.description,
      price: dish.price,
      category: dish.category,
      foodType: dish.foodType,
      previewImg: dish.previewImg ?? '',
      isAvailable: dish.isAvailable,
    });

    return dish;
  }

  async update({
    data,
    user,
    dishId,
  }: {
    data: UpdateDishDto;
    user: DecodedRestaurantTokenType;
    dishId: string;
  }) {
    const dish = await this.es.getDocument<DishDTO>('dishes', dishId);
    if (!dish) throw new HttpException('Dish not found', HttpStatus.NOT_FOUND);
    const restaurant = await db.restaurant.findUnique({
      where: { orgId: user.restaurantId },
    });
    if (!restaurant)
      throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
    if (restaurant.orgId !== user.restaurantId) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }
    await this.es.updateDocument('dishes', dishId, data);

    await db.dish.update({
      where: { id: dishId },
      data,
    });
    return {
      message: 'Dish updated successfully',
    };
  }

  async remove({
    user,
    dishId,
  }: {
    user: DecodedRestaurantTokenType;
    dishId: string;
  }) {
    const dish =
      (await db.dish.findUnique({
        where: { id: dishId },
      })) && (await this.es.getDocument<DishDTO>('dishes', dishId));

    if (!dish) throw new HttpException('Dish not found', HttpStatus.NOT_FOUND);
    const restaurant = await db.restaurant.findUnique({
      where: { orgId: user.restaurantId },
    });
    if (!restaurant)
      throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
    if (restaurant.orgId !== user.restaurantId) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }
    await db.dish.delete({
      where: { id: dishId },
    });
    await this.es.removeDocument('dishes', dishId);
    return {
      message: 'Dish deleted successfully',
    };
  }
  async availability({
    user,
    data,
  }: {
    user: DecodedRestaurantTokenType;
    data: AvailablityDto;
  }) {
    const dish =
      (await db.dish.findUnique({
        where: { id: data.dishId },
      })) && (await this.es.getDocument<DishDTO>('dishes', data.dishId));

    if (!dish) throw new HttpException('Dish not found', HttpStatus.NOT_FOUND);
    const restaurant = await db.restaurant.findUnique({
      where: { orgId: user.restaurantId },
    });
    if (!restaurant)
      throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
    if (restaurant.orgId !== user.restaurantId) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }

    await db.dish.update({
      where: {
        id: data.dishId,
      },
      data: {
        isAvailable: {
          set: data.isAvailable,
        },
      },
    });
    await this.es.updateDocument('dishes', data.dishId, {
      isAvailable: data.isAvailable,
    });
    return {
      message: 'Availability updated successfully',
    };
  }
}
