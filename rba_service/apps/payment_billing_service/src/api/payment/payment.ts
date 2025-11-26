import { BillingResponse, Product } from '@rba_service/protos';
import { db } from 'src/lib/prisma';
import { PaymentUtil } from './util';
import { DiscountType } from 'src/lib/prisma';
import axios, { AxiosInstance } from 'axios';
import { Injectable } from '@nestjs/common';

@Injectable()
export class Payment {
  private razorpayAPI: AxiosInstance;
  constructor(private readonly util: PaymentUtil) {
    const key = process.env.RAZORPAY_KEY_ID;
    const secret = process.env.RAZORPAY_KEY_SECRET;
    this.razorpayAPI = axios.create({
      baseURL: 'https://api.razorpay.com/v1',
      headers: {
        Authorization: `${key}:${secret}`,
      },
    });
  }
  async getTotal({
    promocodeId,
    amount,
    userId,
    restaurantId,
  }: {
    promocodeId?: string;
    userId: string;
    restaurantId: string;
    amount: number;
  }): Promise<{ total: number; isAdded: boolean; message: string }> {
    const promo = await db.promocode.findFirst({
      where: {
        id: promocodeId,
        isActive: true,
        startDate: { lte: new Date() },
        AND: [
          {
            OR: [{ forId: restaurantId }, { forId: userId }],
          },
          {
            OR: [
              { singleUse: false },
              { AND: [{ singleUse: true }, { usage: { lt: 1 } }] },
            ],
          },
          {
            OR: [{ endDate: null }, { endDate: { gte: new Date() } }],
          },
        ],
      },
    });

    if (
      !promo ||
      promo === null ||
      (promo.totalLimit !== null && promo.totalLimit <= promo.usage)
    ) {
      console.warn(
        '[BILLING] Either the promocode is not valid for this user  is lower then the min limit',
      );
      return {
        total: amount,
        isAdded: false,
        message: 'Promocode is not valid',
      };
    }
    if (amount < promo.minOrderValue) {
      console.warn('[BILLING] Amount is lower then the min limit');
      return {
        total: amount,
        isAdded: false,
        message: 'Amount is lower then limit',
      };
    }

    let discount = amount;
    if (promo.discountType === DiscountType.PERCENTAGE) {
      discount = (amount * promo.discountValue) / 100;
      if (promo.maxDiscount > 0) {
        discount = Math.min(discount, promo.maxDiscount);
      }
    } else if (promo.discountType === DiscountType.FLAT) {
      discount = amount - promo.discountValue;
    }

    discount = Math.min(discount, amount);

    return {
      total: discount,
      isAdded: true,
      message: 'Promocode has been added to your payment',
    };
  }
  async getPartnerFee({
    restaurantId,
    userId,
    addressId,
  }: {
    restaurantId: string;
    userId: string;
    addressId: string;
  }) {
    // const { restaurant } = await this.util.getRestaurant({ id: restaurantId });
    // if (!restaurant) {
    //   console.warn(
    //     '[BILLING] Restaurant not found ,falling back to default value',
    //   );
    //   return 40;
    // }

    // // const { user } = await this.util.getUser({ id: userId, addressId });
    // if (!restaurant) {
    //   console.warn(
    //     '[BILLING] Restaurant not found ,falling back to default value',
    //   );
    //   return 40;
    // }
    // // const { path } = await this.util.getDistance({
    // //   coords: [
    // //     { lat: '', lon: '' },
    // //     { lat: '', lon: '' },
    // //   ],
    // // });
    // // if (!path) {
    // //   console.warn(
    // //     '[BILLING] Path returns as undefined ,falling back to default value',
    // //   );
    // //   return 40;
    // // }

    // // let rawDistance = path.routes[0].summary?.distance;
    // // if (!rawDistance) {
    // //   console.warn(
    // //     '[BILLING] Path returns distance as undefined ,falling back to default value',
    // //   );
    // //   return 40;
    // // }
    // // const distance = rawDistance / 1000; // converting into meters
    // const distance = 5;
    // if (distance <= 4) {
    //   return 40;
    // } else if (distance > 10) {
    //   return 100;
    // } else {
    //   let extra = distance - 4;
    //   let extraAmount = extra * 10; // per km more then 40 , extra 10/-
    //   return 40 + extraAmount;
    // }
    return 40; // constant fee
  }
  async billCalculation({
    list,
    userId,
    restaurantId,
    promocodeId,
    addressId,
    tip,
  }: {
    list: Product[];
    userId: string;
    restaurantId: string;
    promocodeId?: string;
    addressId: string;
    tip: number;
  }): Promise<BillingResponse> {
    const products = list.map((ele) => {
      return { id: ele.productId };
    });
    const res = await this.util.getPricing({ products });

    const pricing = new Map();
    res.productPricing.map((ele) => {
      pricing.set(ele.id, ele.price);
    });

    const quantity = new Map();
    list.map((ele) => {
      quantity.set(ele.productId, ele.quantity);
    });

    console.log(pricing, quantity);

    let amount = 0;

    for (let item of list) {
      const price = pricing.get(item.productId) ?? 0;
      const qty = quantity.get(item.productId) ?? 0;
      console.log(price, qty);
      amount += price * qty;
    }
    console.log('[Amount]', amount);
    const afterPromocode = await this.getTotal({
      promocodeId,
      amount,
      userId,
      restaurantId,
    });
    console.log(afterPromocode);

    const partnerFee = await this.getPartnerFee({
      userId,
      restaurantId,
      addressId,
    });
    console.log(afterPromocode, partnerFee, tip);
    const platformFee = 5; // 5/-
    const subtotal = partnerFee + afterPromocode.total + platformFee;
    const tax = subtotal * 0.1; // 10%
    const total = subtotal + tax + tip;

    console.log({
      bill: {
        partnerFee,
        amount,
        total,
        platformFee,
        tax,
        tip,
      },
      message: afterPromocode.message,
    });
    return {
      bill: {
        partnerFee,
        amount,
        total,
        platformFee,
        tax,
        tip,
      },
      message: afterPromocode.message,
    };
  }
  catch(_) {
    return {
      message: 'Error calculating of bill',
    };
  }

  async createOrderId({
    total,
    requestId,
  }: {
    total: number;
    requestId: string;
  }) {
    const payment = await db.payment.findUnique({
      where: {
        requestId,
      },
    });

    if (!payment || payment.total === 0) {
      throw new Error("Payment object doesn't exist");
    }
    const url = '/orders';

    const res = await this.razorpayAPI.post(url, {
      currency: 'INR',
      amount: total * 100,
      notes: {
        requestId,
      },
    });

    if (res.data.error) {
      console.log(res.data.error);
      throw new Error(
        `Error creating payment object ${res.data.error.description}`,
      );
    }

    return res.data as {
      id: string;
    };
  }
}
