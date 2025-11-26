import {
  PartnerServiceClient,
  PartnerRequest,
  PartnerResponse,
} from "@rba_service/protos";
import { credentials } from "@grpc/grpc-js";

import dotenv from "dotenv";
dotenv.config();
export class Partner {
  private client: PartnerServiceClient;
  constructor() {
    this.client = new PartnerServiceClient(
      process.env.PARTNER_SERVICE_URL as string,
      credentials.createInsecure()
    );
    console.log(Object.keys(this.client));
  }

  async getPartner(props: PartnerRequest): Promise<PartnerResponse> {
    return new Promise((resolve, reject) => {
      this.client.getPartner(props, (err, response) => {
        if (err) {
          console.error("gRPC error getting partner details:", err);
          return reject(false);
        }
        resolve(response);
      });
    });
  }
}
