/*
  Warnings:

  - You are about to drop the column `orderId` on the `Order` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[requestId]` on the table `Order` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `requestId` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."Order_orderId_key";

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "orderId",
ADD COLUMN     "requestId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Order_requestId_key" ON "Order"("requestId");
