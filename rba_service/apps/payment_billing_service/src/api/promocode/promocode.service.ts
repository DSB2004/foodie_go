import { Injectable } from '@nestjs/common';
import {
  PromocodeDeleteDetails,
  PromocodeUpdateDetails,
  PromocodeCreateDetails,
  PromocodeGetRequest,
  StatusResponse,
  PromocodeResponse,
} from '@rba_service/protos';
import { db } from 'src/lib/prisma';
import { DiscountType, ForType } from 'generated/prisma';
@Injectable()
export class PromocodeService {
  async createPromocode(
    details: PromocodeCreateDetails,
  ): Promise<StatusResponse> {
    try {
      await db.promocode.create({
        data: {
          ...details,
          discountType: details.discountType as DiscountType,
          forType: details.forType as ForType,
        },
      });
      return { status: true, message: 'Created promocode' };
    } catch (err) {
      return { status: false, message: 'Failed to create promocode' };
    }
  }
  async updatePromocode(
    details: PromocodeUpdateDetails,
  ): Promise<StatusResponse> {
    try {
      await db.promocode.update({
        where: {
          id: details.id,
        },
        data: {
          ...details,
          discountType: details.discountType as DiscountType,
          forType: details.forType as ForType,
        },
      });
      return { status: true, message: 'Updated promocode' };
    } catch (err) {
      return { status: false, message: 'Failed to update promocode' };
    }
  }

  async deletePromocode({
    id,
  }: PromocodeDeleteDetails): Promise<StatusResponse> {
    try {
      await db.promocode.delete({
        where: {
          id,
        },
      });
      return { status: true, message: 'Deleted promocode' };
    } catch (err) {
      return { status: false, message: 'Failed to delete promocode' };
    }
  }
  async getPromocodes({
    userId,
    restaurantId,
  }: PromocodeGetRequest): Promise<PromocodeResponse> {
    try {
      const promocode = await db.promocode.findMany({
        where: {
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

      return {
        message: 'List of promocodes',
        promocode: promocode.map((ele) => {
          return {
            ...ele,
            startDate: ele.startDate.toISOString(),
            endDate: ele.endDate?.toISOString(),
            createdAt: ele.createdAt.toISOString(),
            updatedAt: ele.updatedAt?.toISOString(),
            totalLimit: ele.totalLimit || undefined,
          };
        }),
      };
    } catch (err) {
      return { message: 'Failed to get promocodes', promocode: [] };
    }
  }
}
