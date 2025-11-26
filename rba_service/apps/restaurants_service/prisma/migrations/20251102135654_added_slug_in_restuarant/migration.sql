/*
  Warnings:

  - Added the required column `slug` to the `Restaurant` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Restaurant" ADD COLUMN     "slug" TEXT NOT NULL,
ALTER COLUMN "cuisine" DROP NOT NULL,
ALTER COLUMN "foodType" DROP NOT NULL,
ALTER COLUMN "phoneNo" DROP NOT NULL;
