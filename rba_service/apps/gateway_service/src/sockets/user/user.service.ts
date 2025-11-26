import { Injectable } from '@nestjs/common';
import { Partner } from '@rba_service/partner';
import { Order } from '@rba_service/order';
import {
  OrderPickedKafkaPayload,
  OrderDeliveredKafkaPayload,
  OrderReadyKafkaPayload,
  RestaurantRejectedKafkaPayload,
  DriverAcceptedKafkaPayload,
  RestaurantAcceptedKafkaPayload,
  PaymentInitializedKafkaPayload,
} from '@rba_service/types';

import { SocketGateway } from '../socket.gateway';

export enum ActionSocketEVENT {
  ORDER_UPDATE = 'order_update',
}

export enum SocketUpdateType {
  ORDER_READY = 'order_ready',
  ORDER_PICKED = 'order_picked',
  ORDER_DELIVERED = 'order_delivered',
  DRIVER_ACCEPTED = 'driver_accepted',
  RESTAURANT_ACCEPTED = 'restaurant_accepted',
  RESTAURANT_REJECTED = 'restaurant_rejected',
  RESTAURANT_CANCELLED = 'restaurant_cancelled',
  ORDER_VERIFY = 'order_verified',
  PAYMENT_INITIALIZED = 'payment_initialized',
  PAYMENT_VERIFY = 'payment_verified',
}

export const SocketUserMessages = {
  [SocketUpdateType.ORDER_READY]: 'Your order is prepared and ready!',
  [SocketUpdateType.ORDER_PICKED]:
    'Your order has been picked by the delivery partner.',
  [SocketUpdateType.ORDER_DELIVERED]:
    'Your order has been delivered. Enjoy your meal!',
  [SocketUpdateType.DRIVER_ACCEPTED]:
    'A delivery partner has been assigned to your order.',
  [SocketUpdateType.RESTAURANT_ACCEPTED]:
    'The restaurant has accepted your order.',
  [SocketUpdateType.RESTAURANT_REJECTED]:
    'The restaurant has rejected your order.',
  [SocketUpdateType.RESTAURANT_CANCELLED]:
    'The restaurant has cancelled your order.',
};

@Injectable()
export class UserService {
  constructor(
    private readonly order: Order,
    private readonly socket: SocketGateway,
    private readonly partner: Partner,
  ) {}

  private async getOrderFromPayload(payload: {
    requestId: string;
  }): Promise<{ userId: string; requestId: string }> {
    const requestId = payload?.requestId;
    if (!requestId) throw new Error('Invalid payload: missing requestId');

    const order = await this.order.getOrder({ orderId: requestId });
    if (!order.order?.userId)
      throw new Error(`Order not found for requestId: ${requestId}`);

    return { userId: order.order.userId, requestId };
  }

  private async sendOrderUpdate(
    userId: string,
    updateType: SocketUpdateType,
    payload: any,
  ) {
    const message = SocketUserMessages[updateType];

    await this.socket.emitToUser(userId, ActionSocketEVENT.ORDER_UPDATE, {
      type: updateType,
      message,
      payload,
      timestamp: new Date().toISOString(),
    });
  }

  // 🔹 Handlers
  async orderReady(payload: OrderReadyKafkaPayload) {
    const { userId } = await this.getOrderFromPayload(payload);
    return this.sendOrderUpdate(userId, SocketUpdateType.ORDER_READY, payload);
  }

  async orderPicked(payload: OrderPickedKafkaPayload) {
    const { userId } = await this.getOrderFromPayload(payload);
    return this.sendOrderUpdate(userId, SocketUpdateType.ORDER_PICKED, payload);
  }

  async orderDelivered(payload: OrderDeliveredKafkaPayload) {
    const { userId } = await this.getOrderFromPayload(payload);
    return this.sendOrderUpdate(
      userId,
      SocketUpdateType.ORDER_DELIVERED,
      payload,
    );
  }

  async driverAccepted(payload: DriverAcceptedKafkaPayload) {
    const { userId, requestId } = await this.getOrderFromPayload(payload);
    const partner = await this.partner.getPartner({
      id: payload.partnerId,
    });
    return this.sendOrderUpdate(userId, SocketUpdateType.DRIVER_ACCEPTED, {
      partner: partner.partner,
      requestId,
    });
  }

  async restaurantAccepted(payload: RestaurantAcceptedKafkaPayload) {
    const { userId } = await this.getOrderFromPayload(payload);
    return this.sendOrderUpdate(
      userId,
      SocketUpdateType.RESTAURANT_ACCEPTED,
      payload,
    );
  }

  async restaurantRejected(payload: RestaurantRejectedKafkaPayload) {
    const { userId } = await this.getOrderFromPayload(payload);
    return this.sendOrderUpdate(
      userId,
      SocketUpdateType.RESTAURANT_REJECTED,
      payload,
    );
  }

  async orderVerified(payload: { requestId: string; userId: string }) {
    const { userId } = payload;
    console.log('[USER GATEWAY] Order verified', payload);
    if (!userId) {
      console.warn('Invalid payload: missing userId');
    }

    await this.socket.emitToUser(userId, ActionSocketEVENT.ORDER_UPDATE, {
      type: SocketUpdateType.ORDER_VERIFY,
      message: 'Order has been verified',
      payload,
      timestamp: new Date().toISOString(),
    });

    return { success: true };
  }

  async paymentInitialized(payload: PaymentInitializedKafkaPayload) {
    const { userId } = await this.getOrderFromPayload(payload);
    console.log('[USER GATEWAY] Payment initialized', payload);
    if (!userId) {
      console.warn('Invalid payload: missing userId');
    }

    await this.socket.emitToUser(userId, ActionSocketEVENT.ORDER_UPDATE, {
      type: SocketUpdateType.PAYMENT_INITIALIZED,
      message: 'Payment initialized',
      payload:payload.payment,
      timestamp: new Date().toISOString(),
    });

    return { success: true };
  }
  async paymentVerified(payload: { requestId: string }) {
    const { userId } = await this.getOrderFromPayload(payload);
    console.log('[USER GATEWAY] Payment verified', payload);
    if (!userId) {
      console.warn('Invalid payload: missing userId');
    }

    await this.socket.emitToUser(userId, ActionSocketEVENT.ORDER_UPDATE, {
      type: SocketUpdateType.PAYMENT_VERIFY,
      message: 'Payment has been verified',
      payload,
      timestamp: new Date().toISOString(),
    });

    return { success: true };
  }
}
