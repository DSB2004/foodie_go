import {
  WorkerResponse,
  WorkerServiceClient,
  ImageRequest,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class Image {
  private client: WorkerServiceClient;
  constructor() {
    this.client = new WorkerServiceClient(
      process.env.WORKER_SERVICE_URL as string,
      credentials.createInsecure()
    );
  }
  async UploadImage(props: ImageRequest): Promise<WorkerResponse> {
    return new Promise((resolve, reject) => {
      this.client.uploadImage(
        props,

        (err, response) => {
          if (err) {
            console.error("gRPC UploadImage error:", err);
            return reject(false);
          }
          resolve(response);
        }
      );
    });
  }
}
