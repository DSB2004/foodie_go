import { BadRequestException, Injectable } from '@nestjs/common';
import { type DecodedRestaurantTokenType } from '@rba_service/types';
import { db } from 'src/lib/prisma';
import { Payment } from '@rba_service/payment';

@Injectable()
export class StatsService {
  constructor(private readonly payment: Payment) {}

  async stats({ user }: { user: DecodedRestaurantTokenType }) {
    const { restaurantId: orgId } = user;

    const restaurant = await db.restaurant.findUnique({
      where: {
        orgId,
      },
    });
    if (!restaurant)
      throw new BadRequestException({ message: 'Restaurant not found' });
    const { id: restaurantId } = restaurant;
    const orders = await db.order.findMany({
      where: { restaurantId },
    });

    const users = await db.restaurantUser.findMany({
      where: { restaurantId: orgId },
    });

    const dishes = await db.dish.findMany({
      where: { restaurantId },
    });
    console.log(orders, dishes);
    const payments = (
      await Promise.all(
        orders.map((o) => this.payment.getPayment({ requestId: o.requestId })),
      )
    )
      .map((p) => p.payment)
      .filter((p): p is NonNullable<typeof p> => !!p);

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    const now = new Date();

    const revLast7 = payments
      .filter(
        (p) =>
          new Date(p.createdAt) >=
          new Date(now.getTime() - 7 * 24 * 3600 * 1000),
      )
      .reduce((sum, p) => sum + p.amount, 0);

    const revLast30 = payments
      .filter(
        (p) =>
          new Date(p.createdAt) >=
          new Date(now.getTime() - 30 * 24 * 3600 * 1000),
      )
      .reduce((sum, p) => sum + p.amount, 0);

    const avgRevenue = payments.length ? totalRevenue / payments.length : 0;

    const last24HoursStart = new Date(now.getTime() - 24 * 3600 * 1000);

    const hourlyData: { hour: string; revenue: number; count: number }[] = [];

    for (let i = 0; i < 24; i++) {
      const from = new Date(last24HoursStart.getTime() + i * 3600 * 1000);
      const to = new Date(from.getTime() + 3600 * 1000);

      const filtered = payments.filter(
        (p) => new Date(p.createdAt) >= from && new Date(p.createdAt) < to,
      );

      hourlyData.push({
        hour: `${from.getHours()}:00`,
        revenue: filtered.reduce((sum, p) => sum + p.amount, 0),
        count: filtered.length,
      });
    }
    const stats = {
      users: users.length,
      dishes: dishes.length,
      orderCount: orders.length,
      paymentsCount: payments.length,
      totalRevenue,
      last7DaysRevenue: revLast7,
      last30DaysRevenue: revLast30,
      avgRevenuePerOrder: avgRevenue,
      graph: {
        hourlyRevenue: hourlyData,
      },
    };
    console.log(stats.graph.hourlyRevenue);
    return {
      users: users.length,
      dishes: dishes.length,
      orderCount: orders.length,
      paymentsCount: payments.length,
      totalRevenue,
      last7DaysRevenue: revLast7,
      last30DaysRevenue: revLast30,
      avgRevenuePerOrder: avgRevenue,
      graph: {
        hourlyRevenue: hourlyData,
      },
    };
  }
}
