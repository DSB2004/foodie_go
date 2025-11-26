import {
  HttpException,
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
  Req,
} from '@nestjs/common';
import { AcceptOrderDto, ManualVerificationDto, OrderDto } from './order.dto';
import { KafkaProducer } from 'src/kafka/kafka.producer';

import {
  OrderPickedKafkaEvent,
  OrderDeliveredKafkaEvent,
  DriverRejectedKafkaEvent,
  DriverCancelKafkaEvent,
  PartnerStatus,
  type UserToken,
  UserDecodedToken,
  UserVerifyKafkaEvent,
  RestaurantVerifyKafKaEvent,
} from '@rba_service/types';
import { OrderDetails } from 'src/app.types';
import { db, Status } from 'src/lib/prisma';
import { Order } from '@rba_service/order';
import { OrderStatus } from '@rba_service/types';
import { Restaurant } from '@rba_service/restaurant';
import { User } from '@rba_service/user';
import { Payment } from '@rba_service/payment';
@Injectable()
export class OrdersService {
  constructor(
    private readonly producer: KafkaProducer,
    private readonly order: Order,
    private readonly restaurant: Restaurant,
    private readonly user: User,
    private readonly payment: Payment,
  ) {}
  async createOrder(order: OrderDto) {
    console.warn(`[ORDER CONSUMER] Creating Order ${order.requestId}`);
    await db.order.create({
      data: {
        requestId: order.requestId,
      },
    });
    return true;
  }

  async pickedup({ requestId }: OrderDto) {
    const order = await this.order.getOrderVerification({ orderId: requestId });
    const status = await this.order.getOrderStatus({ orderId: requestId });
    if (!order || !order.verification || !status || !status.status) {
      console.warn("[ORDER CONSUMER] Order doesn't exist");
      throw new NotFoundException({
        message: 'Order not found',
      });
    }
    if (!order.verification.verifiedByRestaurant) {
      console.warn(
        "[ORDER CONSUMER] Order hasn't been verified by restaurant yet",
      );
      throw new BadRequestException({
        message: "Order hasn't been verified by restaurant",
      });
    }
    if (status.status !== OrderStatus.ORDER_READY) {
      console.warn("[ORDER CONSUMER] Order isn't marked ready yet");
      throw new BadRequestException({
        message: 'Order is not ready yet',
      });
    }

    await this.producer.produce(OrderPickedKafkaEvent, [{ requestId }]);

    return { status: 201, message: 'Order pickedup marked' };
  }

  async delivered({ requestId }: OrderDto, user: UserDecodedToken) {
    const order = await this.order.getOrderVerification({ orderId: requestId });

    if (!order || !order.verification) {
      console.warn("[ORDER CONSUMER] Order doesn't exist");
      throw new NotFoundException({
        message: 'Order not found',
      });
    }
    if (!order.verification.verifiedByUser) {
      console.warn("[ORDER CONSUMER] Order hasn't been verified by user yet");
      throw new BadRequestException({
        message: "Order hasn't been verified by user",
      });
    }
    const payment = await this.payment.getPayment({ requestId });
    if (!payment)
      throw new BadRequestException({ message: 'Payment not found' });

    if (!payment.payment?.verified) {
      throw new BadRequestException({
        message: 'Payment verification is pending',
      });
    }

    await db.partner.update({
      where: { authId: user.authId },
      data: { status: Status.ACTIVE },
    });

    await this.producer.produce(OrderDeliveredKafkaEvent, [{ requestId }]);

    return { status: 201, message: 'Order delivered marked' };
  }

  async verifyUser({ id, otp }: { id: string; otp: string }) {
    const order = await this.order.getOrder({ orderId: id });

    if (!order || !order.order || !order.order?.orderVerification) {
      throw new BadRequestException({ message: 'Order details not found' });
    }
    const userOtp = order.order.orderVerification.userOtp;
    if (otp !== userOtp)
      throw new BadRequestException({
        message: 'Failed verification! Otp is incorrect',
      });
    await this.producer.produce(UserVerifyKafkaEvent, [
      { requestId: id, userId: order.order.userId },
    ]);
    return { status: 201, message: 'User marked verified' };
  }
  async verifyRestaurant({ id, otp }: { id: string; otp: string }) {
    const order = await this.order.getOrder({ orderId: id });
    console.log(order);
    if (!order || !order.order || !order.order?.orderVerification) {
      throw new BadRequestException({ message: 'Order details not found' });
    }
    const restaurantOtp = order.order.orderVerification.restaurantOtp;
    if (otp !== restaurantOtp)
      throw new BadRequestException({
        message: 'Failed verification! Otp is incorrect',
      });
    await this.producer.produce(RestaurantVerifyKafKaEvent, [
      { requestId: id, restaurantId: order.order.restaurantId },
    ]);
    return { status: 201, message: 'Restaurant marked verified' };
  }
  // async cancelled(data: AcceptOrderDto) {
  //   const { orderId, authId } = data;
  //   const order = await this.order.getOrderStatus({ orderId });

  //   if (!order || !order.status) {
  //     throw new NotFoundException({ message: 'Order not found' });
  //   }

  //   const partner = await db.partner.findUnique({
  //     where: { authId: data.authId },
  //     select: {
  //       id: true,
  //     },
  //   });

  //   if (!partner) {
  //     throw new NotFoundException({ message: 'Partner not found' });
  //   }
  //   await this.producer.produce(DriverCancelKafkaEvent, [order]);
  //   await db.partner.update({
  //     where: { id: partner.id },
  //     data: { status: Status.ACTIVE },
  //   });

  //   console.info(
  //     `[ORDER CONSUMER] Partner ${partner.id} cancelled Order ${data.orderId}, reassigning nearby driver `,
  //   );

  //   return { status: 200, message: 'Order cancelled by driver' };
  // }

  async getOrders(user: UserDecodedToken) {
    const partner = await db.partner.findUnique({
      where: {
        authId: user.authId,
      },
    });
    if (!partner) {
      throw new BadRequestException({ message: 'Partner not found' });
    }
    const list = await db.order.findMany({
      where: {
        partnerId: partner.id,
      },
      orderBy: { createdAt: 'desc' },
    });
    const orders = (
      await Promise.all(
        list.map(async (ele) => {
          const { order } = await this.order.getOrder({
            orderId: ele.requestId,
          });
          if (order) {
            const { orderExtraInfo, orderVerification, ...details } = order;
            return { ...ele, ...details };
          }
          return null;
        }),
      )
    ).filter((ele) => ele !== null) as any[];

    return { message: 'Order details', orders };
  }

  async getOrder(u: UserDecodedToken, id: string) {
    const order = await this.order.getOrder({ orderId: id });
    if (!order || !order.order)
      throw new BadRequestException({ message: 'Order not found' });

    const restaurant = await this.restaurant.getRestaurant({
      id: order.order.restaurantId,
    });

    const products = await this.restaurant.getProduct({
      products: order.order.products.map((ele) => {
        return { id: ele.productId };
      }),
    });

    const payment = await this.payment.getPayment({ requestId: id });
    const list = order.order.products;

    const user = await this.user.getUser({
      id: order.order.userId,
      addressId: order.order.addressId,
    });
    if (!restaurant.restaurant || !user.user || !user.user.address)
      throw new BadRequestException({ message: 'Order details not found' });

    const details: OrderDetails = {
      order: {
        ...order.order,
        orderVerification: {
          verifiedByRestaurant:
            order.order.orderVerification?.verifiedByRestaurant ?? false,
          verifiedByUser:
            order.order.orderVerification?.verifiedByUser ?? false,
        },
      },
      // @ts-ignore
      payment: payment.payment,
      pickup: restaurant.restaurant,
      dropoff: { ...user.user, address: user.user.address },
      products: products.productPricing.map((product) => {
        return {
          ...product,
          quantity: list.find((ele) => ele.productId === product.id)?.quantity,
        };
      }),
    };

    return {
      message: 'Order details',
      order: { ...details, message: "'A new order has been assigned to you" },
    };
  }

  async manualPaymentVerfication({
    requestId,
    user,
    data,
  }: {
    user: UserDecodedToken;
    requestId: string;
    data: ManualVerificationDto;
  }) {
    console.log('[MANUAL VERIFICATION CALLED]');
    const partner = await db.partner.findUnique({
      where: {
        authId: user.authId,
      },
    });
    if (!partner)
      throw new BadRequestException({ message: 'Partner not found' });
    const payment = await this.payment.getPayment({ requestId });
    if (!payment)
      throw new BadRequestException({ message: 'Payment not found' });
    // try {
    const verify = await this.payment.manualVerification({
      partnerId: partner.id,
      amountPaid: data.amountPaid,
      requestId,
    });
    console.log(verify);
    return { status: 200, verify, message: 'Verification done' };
    // } catch (err) {
    //   throw new BadRequestException({
    //     message: 'Payment verification failed! Incorrect Amount added',
    //   });
    // }
  }
}
