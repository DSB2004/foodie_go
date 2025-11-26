import { Injectable, NotFoundException } from '@nestjs/common';
import { db } from 'src/lib/prisma';
import { credentials } from '@grpc/grpc-js';
import {
  PaymentServiceClient,
  BillingRequest,
  BillingResponse,
  PaymentOrderResponse,
  RequestId,
} from '@rba_service/protos';
@Injectable()
export class PaymentService {
  private client: PaymentServiceClient;
  constructor() {
    this.client = new PaymentServiceClient(
      process.env.PAYMENT_SERVICE_URL as string,
      credentials.createInsecure(),
    );
  }

  async getUserId(authId: string) {
    const user = await db.user.findUnique({ where: { authId } });
    if (!user) throw new NotFoundException({ message: 'User not found' });
    return user.id;
  }
  async getBill(props: BillingRequest): Promise<BillingResponse> {
    return new Promise((resolve, reject) => {
      this.client.getBillingInfo(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }

  async createPaymentOrder(props: RequestId): Promise<PaymentOrderResponse> {
    return new Promise((resolve, reject) => {
      this.client.createPaymentOrder(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
