import {
  UserRequest,
  UserResponse,
  UserServiceClient,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class User {
  private client: UserServiceClient;
  constructor() {
    this.client = new UserServiceClient(
      process.env.USER_SERVICE_URL as string,
      credentials.createInsecure()
    );
  }

  async getUser(props: UserRequest): Promise<UserResponse> {
    return new Promise((resolve, reject) => {
      this.client.getUser(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting user details:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
