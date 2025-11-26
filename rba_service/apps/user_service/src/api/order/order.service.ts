import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { KafkaProducer } from 'src/kafka/kafka.producer';
import { db } from 'src/lib/prisma';
import {
  OrderPlaceKafkaEvent,
  UserCancelKafkaEvent,
  OrderPlacedKafkaPayload,
} from '@rba_service/types';
import { OrderStatus } from '@rba_service/types';
import { CreateOrderDto } from './order.dto';
import { Order } from '@rba_service/order';
import { Restaurant } from '@rba_service/restaurant';
import { Partner } from '@rba_service/partner';
import { Payment } from '@rba_service/payment';
import { PartnerResponse } from '@rba_service/protos';
@Injectable()
export class OrderService {
  constructor(
    private readonly producer: KafkaProducer,
    private readonly payment: Payment,
    private readonly partner: Partner,
    private readonly order: Order,
    private readonly restaurant: Restaurant,
  ) {}
  async placeOrder(data: CreateOrderDto) {
    const user = await db.user.findUnique({
      where: {
        authId: data.authId,
      },
      select: {
        id: true,
        name: true,
        phone: true,
        profileImg: true,
        ongoingOrder: true,
      },
    });
    if (!user) {
      console.warn('User account not found');
      throw new NotFoundException({ message: 'Account not found' });
    }
    if (user?.ongoingOrder) {
      console.warn("Ongoing order ,can't place right now");
      throw new BadRequestException({ message: 'Order ongoing' });
    }
    let address: any = null;
    address = await db.address.findUnique({
      where: {
        userId: user?.id,
        id: data.addressId,
      },
    });

    if (!address || address == null) {
      console.warn('No address found');
      throw new BadRequestException({ messsage: 'No address available' });
    }

    const cart = await db.cart.findUnique({
      where: {
        userId: user.id,
      },
      include: {
        product: {
          select: {
            dishId: true,
            quantity: true,
          },
        },
      },
    });

    if (cart === null) {
      console.warn('No cart found');
      throw new BadRequestException({ messsage: 'No cart available' });
    }

    const request = await db.$transaction(async (prisma) => {
      const request = await prisma.order.create({
        data: {
          userId: user.id,
        },
      });
      const order: OrderPlacedKafkaPayload = {
        requestId: request.id,
        userId: user.id,
        addressId: data.addressId,
        restaurantId: data.restaurantId,
        cart: cart.product,
        paymentMethod: data.paymentMethod,
        tip: data.tip,
      };
      console.log(order);
      await this.producer.produce(OrderPlaceKafkaEvent, [order]);
      await prisma.cart.delete({
        where: {
          userId: user.id,
        },
      });
      return request;
    });
    return {
      status: 201,
      message: 'Order created successfully',
      requestId: request.id,
    };
  }

  async cancelOrder(data: { orderId: string }) {
    // const { orderId } = data;
    // const order = await this.order.getOrderStatus({ orderId });

    // if (!order || order === null || !order.status) {
    //   throw new NotFoundException({ message: 'No order is found' });
    // }
    // if (
    //   this.order.OrderStatusRank[order.status] >=
    //   this.order.OrderStatusRank[OrderStatus.ORDER_PICKED]
    // ) {
    //   throw new BadRequestException({ message: "Can't cancel order now" });
    // }
    // await this.producer.produce(UserCancelKafkaEvent, [order]);
    return { status: 200, message: 'Order cancelled' };
  }

  async getOrder({ orderId }: { orderId: string }) {
    const order = (await this.order.getOrder({ orderId })) as any;

    if (!order || !order.order) {
      throw new NotFoundException({ message: 'No order is found' });
    }

    const baseOrder = order.order;
    const verification = await this.order.getOrderVerification({
      orderId: baseOrder.requestId,
    });

    const restaurant = (await this.restaurant.getRestaurant({
      id: baseOrder.restaurantId,
    })) as any;

    const list = baseOrder.products.map((ele) => {
      return { id: ele.productId };
    });
    const productDetails = await this.restaurant.getProduct({
      products: list,
    });

    const products = productDetails.productPricing.map((ele) => {
      return {
        ...ele,
        quantity:
          baseOrder.products.find((l) => l.productId == ele.id)?.quantity || 0,
      };
    });

    const payment = await this.payment.getPayment({ requestId: orderId });
    let partner: PartnerResponse | null = null;

    if (order.order.partnerId) {
      partner = await this.partner.getPartner({ id: order.order.partnerId });
    }
    return {
      message: 'Order details',
      status: 200,
      order: {
        ...baseOrder,
        partner: partner?.partner,
        payment: payment.payment,
        verification: {
          verifiedByUser: verification.verification?.verifiedByUser ?? false,
          otp: verification.verification?.userOtp,
        },
        products,
        restaurant: restaurant?.restaurant,
      },
    };
  }

  async getOrders({ authId }: { authId: string }) {
    const user = await db.user.findUnique({
      where: { authId },
    });

    if (!user) {
      throw new BadRequestException({
        message: "User doesn't exist",
      });
    }

    const list = await db.order.findMany({
      where: {
        userId: user.id,
      },
      orderBy: { createdAt: 'desc' },
    });

    const orders = await Promise.all(
      list.map(async (or) => {
        const orderData = (await this.order.getOrder({
          orderId: or.id,
        })) as any;

        if (!orderData || !orderData.order) return null;

        const restaurant = await this.restaurant.getRestaurant({
          id: orderData.order.restaurantId,
        });

        return {
          ...orderData.order,
          restaurant: restaurant?.restaurant,
        };
      }),
    );

    return {
      message: 'Order details',
      status: 200,
      orders,
    };
  }
}
