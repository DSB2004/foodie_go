/*
  Warnings:

  - You are about to drop the column `cuisine` on the `Restaurant` table. All the data in the column will be lost.
  - You are about to drop the column `foodType` on the `Restaurant` table. All the data in the column will be lost.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "FoodType" ADD VALUE 'JAIN';
ALTER TYPE "FoodType" ADD VALUE 'EGG';
ALTER TYPE "FoodType" ADD VALUE 'HALAL';
ALTER TYPE "FoodType" ADD VALUE 'KETO';
ALTER TYPE "FoodType" ADD VALUE 'GLUTEN_FREE';

-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "cuisine",
DROP COLUMN "foodType",
ADD COLUMN     "cuisines" "Cuisine"[] DEFAULT ARRAY[]::"Cuisine"[],
ADD COLUMN     "foodTypes" "FoodType"[] DEFAULT ARRAY[]::"FoodType"[],
ADD COLUMN     "keywords" TEXT[] DEFAULT ARRAY[]::TEXT[];
