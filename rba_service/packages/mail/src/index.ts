import {
  WorkerResponse,
  WorkerServiceClient,
  EmailRequest,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class Mail {
  private client: WorkerServiceClient;
  constructor() {
    this.client = new WorkerServiceClient(
      // process.env.WORKER_SERVICE_URL as string,
      "http://localhost:50051",
      credentials.createInsecure()
    );
  }
  async SendMail(props: EmailRequest): Promise<WorkerResponse> {
    return new Promise((resolve, reject) => {
      this.client.sendMail(props, (err, response) => {
        if (err) {
          console.error("gRPC SendMail error:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
