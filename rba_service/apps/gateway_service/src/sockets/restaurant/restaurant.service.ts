import { Injectable } from '@nestjs/common';
import { Order } from '@rba_service/order';
import { SocketGateway } from '../socket.gateway';
import {
  OrderPickedKafkaPayload,
  OrderPlacedKafkaPayload,
} from '@rba_service/types';
import { Restaurant } from '@rba_service/restaurant';
import { request } from 'http';
@Injectable()
export class RestaurantService {
  constructor(
    private readonly socket: SocketGateway,
    private readonly restaurant: Restaurant,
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
  async orderPlaced(payload: OrderPlacedKafkaPayload) {
    const { restaurantId, cart, requestId } = payload;
    console.log('Order called');
    if (!restaurantId) {
      throw new Error('Invalid payload: missing restaurantId');
    }

    const details = await this.restaurant.getProduct({
      products: cart.map((ele) => {
        return { id: ele.dishId };
      }),
    });

    const dish = details.productPricing.map((ele) => {
      return {
        ...ele,
        quantity: cart.find((c) => c.dishId === ele.id)?.quantity || 0,
      };
    });
    await this.notifyUser(
      restaurantId,
      'restaurant_order_placed',
      {
        message: 'A new order has been placed at your restaurant.',
        dish,
        requestId,
      },
      'A new order has been placed at your restaurant.',
    );

    return { success: true };
  }
  async orderVerified(payload: { requestId: string; restaurantId: string }) {
    const { requestId, restaurantId } = payload;
    console.log('[RESTAURANT GATEWAY] Order verified', payload);
    if (!restaurantId) {
      throw new Error('Invalid payload: missing restaurantId');
    }

    await this.notifyUser(
      restaurantId,
      'order_verified',
      {
        message: 'Order has been verified',
        requestId,
      },
      'Order has been verified',
    );

    return { success: true };
  }
}

// interface OrderPlacedKafkaPayload {
//   cart: {
//     dishId: string;
//     quantity: number;
//   }[];
//   userId: string;
//   addressId: string;
//   restaurantId: string;
//   requestId: string;
// }
