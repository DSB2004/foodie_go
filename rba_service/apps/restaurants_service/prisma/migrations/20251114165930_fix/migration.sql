/*
  Warnings:

  - You are about to drop the column `category` on the `Restaurant` table. All the data in the column will be lost.
  - Changed the type of `category` on the `Dish` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Made the column `previewImg` on table `Dish` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Dish" DROP COLUMN "category",
ADD COLUMN     "category" "Category" NOT NULL,
ALTER COLUMN "previewImg" SET NOT NULL;

-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "category";

-- DropEnum
DROP TYPE "public"."DishCategory";
