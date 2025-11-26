import { Injectable } from '@nestjs/common';

import {
  PromocodeCreateDetails,
  PromocodeDeleteDetails,
  PromocodeUpdateDetails,
  PromocodeGetRequest,
  PaymentServiceClient,
  StatusResponse,
  PromocodeResponse,
} from '@rba_service/protos';
import { credentials } from '@grpc/grpc-js';

import dotenv from 'dotenv';
dotenv.config();

@Injectable()
export class PromoService {
  private client: PaymentServiceClient;
  constructor() {
    this.client = new PaymentServiceClient(
      process.env.ORDER_SERVICE_URL as string,
      credentials.createInsecure(),
    );
  }

  async createPromocode(
    props: PromocodeCreateDetails,
  ): Promise<StatusResponse> {
    return new Promise((resolve, reject) => {
      this.client.createPromocode(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }

  async updatePromocode(
    props: PromocodeUpdateDetails,
  ): Promise<StatusResponse> {
    return new Promise((resolve, reject) => {
      this.client.updatePromocode(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
  async deletePromocode(
    props: PromocodeDeleteDetails,
  ): Promise<StatusResponse> {
    return new Promise((resolve, reject) => {
      this.client.deletePromocode(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
  async getPromocode(props: PromocodeGetRequest): Promise<PromocodeResponse> {
    return new Promise((resolve, reject) => {
      this.client.getPromocodes(props, (err, response) => {
        if (err) {
          console.error('gRPC error getting order status:', err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
