import {
  RestaurantServiceClient,
  PricingRequest,
  PricingResponse,
  RestaurantResponse,
  RestaurantRequest,
  PaymentServiceClient,
  BillingRequest,
  BillingResponse,
  RequestId,
  PaymentResponse,
  ManualVerificationRequest,
  ManualVerificationResponse,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class Payment {
  private client: PaymentServiceClient;
  constructor() {
    this.client = new PaymentServiceClient(
      process.env.PAYMENT_SERVICE_URL as string,
      credentials.createInsecure()
    );
  }

  async getBillingInfo(props: BillingRequest): Promise<BillingResponse> {
    return new Promise((resolve, reject) => {
      this.client.getBillingInfo(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting billing info:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }

  async getPayment(props: RequestId): Promise<PaymentResponse> {
    return new Promise((resolve, reject) => {
      this.client.getPaymentByRequestId(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting payment:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }

  async manualVerification(
    props: ManualVerificationRequest
  ): Promise<ManualVerificationResponse> {
    return new Promise((resolve, reject) => {
      this.client.manualVerification(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting payment:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
