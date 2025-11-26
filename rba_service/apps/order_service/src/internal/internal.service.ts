import { BadRequestException, HttpException, Injectable } from '@nestjs/common';
import { db } from 'src/lib/prisma';
import {
  OrderRequest,
  OrderResponse,
  OrderStatusResponse,
  OrderVerificationResponse,
} from '@rba_service/protos';
@Injectable()
export class InternalService {
  async getOrderStatus({
    orderId,
  }: OrderRequest): Promise<OrderStatusResponse> {
    const order = await db.order.findUnique({
      where: {
        requestId: orderId,
      },
    });
    if (!order) {
      throw new BadRequestException({ message: 'Order details not found' });
    }

    return {
      orderId: order?.requestId,
      status: String(order.status),
    };
  }

  async getOrderVerification({
    orderId,
  }: OrderRequest): Promise<OrderVerificationResponse> {
    const order = await db.order.findUnique({
      where: {
        requestId: orderId,
      },
    });
    if (!order) {
      throw new BadRequestException({ message: 'Order details not found' });
    }

    const orderVerification = await db.orderVerification.findUnique({
      where: {
        orderId: order.id,
      },
    });

    return {
      verification: orderVerification ?? undefined,
      message: 'Order verification details found',
    };
  }
  async getOrder({ orderId }: OrderRequest): Promise<OrderResponse> {
    const order = await db.order.findUnique({
      where: {
        requestId: orderId,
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
      throw new BadRequestException({ message: 'Order details not found' });
    }
    const orderVerification = await db.orderVerification.findUnique({
      where: {
        orderId: order.id,
      },
    });
    const orderExtraInfo = await db.orderExtraInfo.findUnique({
      where: {
        orderId: order.id,
      },
    });
    return {
      order: {
        ...order,
        addressId: order.addressId?.toString() || '',
        createdAt: order.createdAt.toString(),
        status: String(order.status),
        partnerId: order.partnerId ?? undefined,
        paymentId: order.paymentId ?? undefined,
        orderExtraInfo: orderExtraInfo ?? undefined,
        orderVerification: orderVerification ?? undefined,
      },
      message: 'Order details found',
    };
  }
}
