/*
  Warnings:

  - You are about to drop the column `isKycVerified` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `kycDocumentType` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `kycDocumentUrl` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `kycSubmittedAt` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `kycVerifiedAt` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `ownerId` on the `Restaurant` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[orgId]` on the table `Restaurant` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `orgId` to the `Restaurant` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Address" ALTER COLUMN "postalCode" SET DATA TYPE TEXT,
ALTER COLUMN "lat" SET DATA TYPE TEXT,
ALTER COLUMN "long" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "isKycVerified",
DROP COLUMN "kycDocumentType",
DROP COLUMN "kycDocumentUrl",
DROP COLUMN "kycSubmittedAt",
DROP COLUMN "kycVerifiedAt",
DROP COLUMN "ownerId",
ADD COLUMN     "isDisabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "orgId" TEXT NOT NULL,
ALTER COLUMN "isActive" SET DEFAULT false;

-- CreateTable
CREATE TABLE "RestaurantTenant" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "isSuspended" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RestaurantTenant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderProduct" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrderProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "RestaurantTenant_userId_key" ON "RestaurantTenant"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "RestaurantTenant_restaurantId_key" ON "RestaurantTenant"("restaurantId");

-- CreateIndex
CREATE UNIQUE INDEX "OrderProduct_orderId_productId_key" ON "OrderProduct"("orderId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "Order_orderId_key" ON "Order"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "Restaurant_orgId_key" ON "Restaurant"("orgId");

-- AddForeignKey
ALTER TABLE "RestaurantTenant" ADD CONSTRAINT "RestaurantTenant_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "Restaurant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderProduct" ADD CONSTRAINT "OrderProduct_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "Restaurant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
