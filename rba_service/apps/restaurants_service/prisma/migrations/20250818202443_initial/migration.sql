/*
  Warnings:

  - You are about to drop the column `imageUrls` on the `Dish` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrls` on the `Restaurant` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Dish" DROP COLUMN "imageUrls";

-- AlterTable
ALTER TABLE "public"."Restaurant" DROP COLUMN "imageUrls";
