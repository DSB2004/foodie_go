import { PrismaClient, Status } from '../../generated/client';

export const db = new PrismaClient();

export { Status };
