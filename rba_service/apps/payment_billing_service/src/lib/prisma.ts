import {
  PrismaClient,
  DiscountType,
  Status,
  PaymentMethod,
} from 'generated/prisma';

const db = new PrismaClient();

export { db, DiscountType, Status, PaymentMethod };
