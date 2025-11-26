import { Injectable } from '@nestjs/common';
import { SocketGateway } from '../socket.gateway';
import { Restaurant } from '@rba_service/restaurant';
import { User } from '@rba_service/user';
import { Order } from '@rba_service/order';
import {
  DriverAcceptedKafkaPayload,
  OrderReadyKafkaPayload,
} from '@rba_service/types';
@Injectable()
export class PartnerService {
  constructor(
    private readonly socket: SocketGateway,
    private readonly restaurant: Restaurant,
    private readonly user: User,
    private readonly order: Order,
  ) {}

  private async notifyUser(
    userId: string,
    event: string,
    data: any,
    message: string,
  ) {
    await this.socket.emitToUser(userId, event, {
      message,
      payload: data,
    });
  }

  async driverAccepted(data: DriverAcceptedKafkaPayload) {
    console.warn('[DRIVER ACCEPTED GATEWAY] Driver accepted notification');
    const order = await this.order.getOrder({ orderId: data.requestId });
    if (!order || !order.order) {
      console.warn('[DRIVER ACCEPTED GATEWAY] Order not found');
      return;
    }

    const restaurant = await this.restaurant.getRestaurant({
      id: order.order.restaurantId,
    });

    const products = await this.restaurant.getProduct({
      products: order.order.products.map((ele) => {
        return { id: ele.productId };
      }),
    });
    const list = order.order.products;

    const user = await this.user.getUser({
      id: order.order.userId,
      addressId: order.order.addressId,
    });
    const msg = {
      order: order.order,
      pickup: restaurant.restaurant,
      dropoff: user.user,
      products: products.productPricing.map((product) => {
        return {
          ...product,
          quantity:
            list.find((ele) => ele.productId === product.id)?.quantity || 0,
        };
      }),
      message: "'A new order has been assigned to you",
    };

    console.log('[PARTNER ORDER UPDATE]', msg);

    await this.notifyUser(
      data.partnerId,
      'partner_order_assigned',
      msg,
      'A new order has been assigned to you',
    );
  }

  async orderReady(data: OrderReadyKafkaPayload) {
    const order = await this.order.getOrder({ orderId: data.requestId });
    if (!order || !order.order) {
      console.warn('[DRIVER ORDER READY] Order not found');
      return;
    }
    if (!order.order.partnerId) {
      console.warn('[DRIVER ORDER READY] Skipping! Partner not assigned');
      return;
    }
    await this.notifyUser(
      order.order.partnerId,
      'parter_order_update',
      {
        order: order.order,
        message: 'Order has been marked ready',
      },
      'Order has been marked ready',
    );
  }
}
