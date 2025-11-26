import {
  OrderRequest,
  OrderServiceClient,
  OrderResponse,
  OrderStatusResponse,
  OrderVerificationResponse,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class Order {
  private client: OrderServiceClient;
  constructor() {
    this.client = new OrderServiceClient(
      process.env.ORDER_SERVICE_URL as string,
      credentials.createInsecure()
    );
  }

  async getOrderStatus(props: OrderRequest): Promise<OrderStatusResponse> {
    return new Promise((resolve, reject) => {
      this.client.getOrderStatus(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting order status:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
  async getOrder(props: OrderRequest): Promise<OrderResponse> {
    return new Promise((resolve, reject) => {
      this.client.getOrderDetail(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting order details:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }

  async getOrderVerification(
    props: OrderRequest
  ): Promise<OrderVerificationResponse> {
    return new Promise((resolve, reject) => {
      this.client.getOrderVerification(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting order verification status:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
