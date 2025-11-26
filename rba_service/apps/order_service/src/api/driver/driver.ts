import { redis } from 'src/lib/redis';
import axios, { AxiosInstance } from 'axios';
import { OrderPartnerInfo } from '@rba_service/types';

export class Driver {
  private partnerAPI: AxiosInstance;

  private _distance = 1;
  private getOrderKey = (orderId: string) => {
    return 'order_' + orderId;
  };
  private requestDriver = (orderId) => {
    //  gPRC call to location service for driver in distance and saves the list in redis
  };

  constructor() {
    let url = process.env.PARTNER_SERVICE_URL as string;
    this.partnerAPI = axios.create({ baseURL: `${url}/partner/` });
  }

  getNextDriver = async (orderId: string): Promise<string> => {
    const key = this.getOrderKey(orderId);
    const isEmpty = (await redis.llen(key)) == 0;

    if (isEmpty) {
      await this.requestDriver(orderId);
      const isEmpty = (await redis.llen(key)) == 0;
      if (isEmpty) throw new Error('No available driver at the moment');
    }
    const driver = await redis.lpop(key);
    if (driver == null) {
      throw new Error('No available driver at the moment');
    }
    return driver;
  };
}
