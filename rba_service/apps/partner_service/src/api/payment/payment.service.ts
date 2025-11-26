import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import {
  ManualVerificationRequest,
  ManualVerificationResponse,
  PaymentServiceClient,
  OrderId,
  PaymentResponse,
} from '@rba_service/protos';

import { credentials } from '@grpc/grpc-js';
import { db } from 'src/lib/prisma';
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
    const partner = await db.partner.findUnique({ where: { authId } });
    if (!partner) throw new NotFoundException({ message: 'User not found' });
    return partner.id;
  }
  async manualVerification(
    props: ManualVerificationRequest,
  ): Promise<ManualVerificationResponse> {
    return new Promise((resolve, reject) => {
      this.client.manualVerification(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          throw new InternalServerErrorException({
            message: 'Internal Server Error',
          });
        }
        if (!response.details)
          throw new InternalServerErrorException({
            message: response.message,
          });
        resolve(response);
      });
    });
  }

  async getOrderDetails(props: OrderId): Promise<PaymentResponse> {
    return new Promise((resolve, reject) => {
      this.client.getPaymentByOrderId(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          throw new InternalServerErrorException({
            message: 'Internal Server Error',
          });
        }
        if (!response.payment)
          throw new NotFoundException({
            message: response.message,
          });
        resolve(response);
      });
    });
  }
}
