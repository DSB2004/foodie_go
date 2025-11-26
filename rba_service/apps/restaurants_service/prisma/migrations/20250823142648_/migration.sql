/*
  Warnings:

  - You are about to drop the column `address` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `landmark` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `lat` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `lon` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `postalCode` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `state` on the `Restaurant` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Restaurant" DROP COLUMN "address",
DROP COLUMN "city",
DROP COLUMN "landmark",
DROP COLUMN "lat",
DROP COLUMN "lon",
DROP COLUMN "postalCode",
DROP COLUMN "state";

-- CreateTable
CREATE TABLE "public"."Address" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "postalCode" INTEGER NOT NULL,
    "address" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'India',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Address_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Address_restaurantId_key" ON "public"."Address"("restaurantId");

-- AddForeignKey
ALTER TABLE "public"."Address" ADD CONSTRAINT "Address_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "public"."Restaurant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
