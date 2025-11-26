import { PrismaClient, OrderStatus } from 'generated/client';

export const db = new PrismaClient();

export { OrderStatus };
