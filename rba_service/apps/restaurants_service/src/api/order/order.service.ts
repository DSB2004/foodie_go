import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import {
  OrderReadyKafkaEvent,
  RestaurantAccepetKafkaEvent,
  RestaurantRejectKafKaEvent,
  OrderPlacedKafkaPayload,
  RestaurantAcceptedKafkaPayload,
  RestaurantRejectedKafkaPayload,
  OrderReadyKafkaPayload,
  DecodedRestaurantTokenType,
} from '@rba_service/types';

import { db } from 'src/lib/prisma';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { Order } from '@rba_service/order';

@Injectable()
export class OrderService {
  constructor(
    private readonly producer: KafkaProducer,
    private readonly order: Order,
  ) {}
  async acceptOrder(id: string) {
    console.log('[ORDER DETAILS] ', id);
    const order = await db.order.findUnique({
      where: {
        requestId: id,
      },
      select: {
        requestId: true,
      },
    });
    if (!order) throw new BadRequestException({ message: 'Order not found' });
    await this.producer.produce(RestaurantAccepetKafkaEvent, [
      order as RestaurantAcceptedKafkaPayload,
    ]);
    console.log('[RESTAURANT ORDER] Order accepted by restaurant');
    return { status: 200, message: 'Order has been accepted' };
  }
  async readyOrder(id: string) {
    const order = await db.order.findUnique({
      where: {
        requestId: id,
      },
      select: {
        requestId: true,
      },
    });
    if (!order) throw new BadRequestException({ message: 'Order not found' });
    await this.producer.produce(OrderReadyKafkaEvent, [
      order as OrderReadyKafkaPayload,
    ]);
    console.log('[RESTAURANT ORDER] Order marked ready by restaurant');
    return { status: 200, message: 'Order has been marked ready' };
  }
  async rejectOrder(id: string) {
    const order = await db.order.findUnique({
      where: {
        requestId: id,
      },
      select: {
        requestId: true,
      },
    });
    if (!order) throw new BadRequestException({ message: 'Order not found' });
    await this.producer.produce(RestaurantRejectKafKaEvent, [
      order as RestaurantRejectedKafkaPayload,
    ]);
    console.log('[RESTAURANT ORDER] Order rejected by restaurant');
    return { status: 200, message: 'Order rejected by restaurant' };
  }
  async createOrder(data: OrderPlacedKafkaPayload) {
    try {
      const list = data.cart;

      if (!list) {
        console.warn('[RESTAURANT ORDER] products list received as undefined');
        return false;
      }

      await db.$transaction(async (prisma) => {
        const order = await prisma.order.create({
          data: {
            requestId: data.requestId,
            restaurantId: data.restaurantId,
          },
        });

        await prisma.orderProduct.createMany({
          data: list.map((ele) => {
            return {
              quantity: ele.quantity,
              productId: ele.dishId,
              orderId: order.id,
            };
          }),
        });
      });
      console.log('[RESTAURANT ORDER] Order placed by restaurant');
      return true;
    } catch (Err) {
      console.error('[RESTAURANT ORDER] failed to create order', Err);
      return false;
    }
  }

  async listOrders({
    user,
    page = 1,
    limit = 10,
  }: {
    user: DecodedRestaurantTokenType;
    page?: number;
    limit?: number;
  }) {
    const restaurant = await db.restaurant.findUnique({
      where: { orgId: user.restaurantId },
    });

    if (!restaurant) {
      throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
    }

    const where: any = { restaurantId: restaurant.id };

    const [ordersDetails, total] = await Promise.all([
      db.order.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          products: {
            select: {
              productId: true,
              quantity: true,
            },
          },
        },
      }),
      db.order.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);
    const orders = await Promise.all(
      ordersDetails.map(async (order) => {
        const status = await this.order.getOrderStatus({
          orderId: order.requestId,
        });

        return {
          ...order,
          status: status.status,
        };
      }),
    );

    return {
      orders,
      page,
      limit,
      total,
      totalPages,
      prev: page === 1 ? null : page - 1,
      next: page < totalPages ? page + 1 : null,
      message: 'Listed orders',
    };
  }

  async getOrderById({
    user,
    orderId,
  }: {
    user: DecodedRestaurantTokenType;
    orderId: string;
  }) {
    try {
      const restaurant = await db.restaurant.findUnique({
        where: { orgId: user.restaurantId },
      });

      if (!restaurant) {
        throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
      }

      const order = await db.order.findFirst({
        where: {
          requestId: orderId,
          restaurantId: restaurant.id,
        },
        include: {
          products: {
            select: {
              productId: true,
              quantity: true,
            },
          },
        },
      });

      if (!order) {
        throw new HttpException('Order not found', HttpStatus.NOT_FOUND);
      }

      const productIds = order.products.map((p) => p.productId);

      const dishes = await db.dish.findMany({
        where: {
          id: { in: productIds },
        },
      });

      const dishMap = Object.fromEntries(dishes.map((d) => [d.id, d]));

      const productDetails = order.products.map((p) => ({
        quantity: p.quantity,
        ...dishMap[p.productId],
      }));

      const status = await this.order.getOrderStatus({
        orderId: order.requestId,
      });

      const { products, ...rest } = order;

      const verification = await this.order.getOrderVerification({
        orderId: order.requestId,
      });

      return {
        ...rest,
        verification: {
          otp: verification.verification?.restaurantOtp,
          restaurantVerified: verification.verification?.verifiedByRestaurant,
        },
        status: status.status,
        products: productDetails,
        message: 'Order details fetched successfully',
      };
    } catch (error) {
      console.log('[ORDER_FETCH_ERROR]', error);

      throw new HttpException(
        'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
