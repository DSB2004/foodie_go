/*
  Warnings:

  - A unique constraint covering the columns `[productId,orderId]` on the table `OrderProduct` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."OrderProduct_orderId_key";

-- CreateIndex
CREATE UNIQUE INDEX "OrderProduct_productId_orderId_key" ON "OrderProduct"("productId", "orderId");
