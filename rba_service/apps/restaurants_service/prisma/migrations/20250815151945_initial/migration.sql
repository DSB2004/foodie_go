-- CreateEnum
CREATE TYPE "public"."Cuisine" AS ENUM ('ITALIAN', 'CHINESE', 'INDIAN', 'MEXICAN', 'JAPANESE', 'THAI', 'AMERICAN', 'FRENCH', 'MEDITERRANEAN', 'KOREAN', 'VIETNAMESE', 'SPANISH', 'GREEK', 'TURKISH', 'BRAZILIAN', 'ARGENTINIAN', 'CARIBBEAN', 'LEBANESE', 'ETHIOPIAN', 'RUSSIAN', 'GERMAN', 'PERSIAN', 'SUSHI', 'FAST_FOOD', 'SEAFOOD', 'DESSERTS', 'STREET_FOOD', 'VEGETARIAN', 'VEGAN');

-- CreateEnum
CREATE TYPE "public"."FoodType" AS ENUM ('VEG', 'NON_VEG', 'VEGAN');

-- CreateEnum
CREATE TYPE "public"."DishCategory" AS ENUM ('STARTER', 'MAIN_COURSE', 'DESSERT', 'BEVERAGE', 'SNACK', 'SALAD', 'SOUP');

-- CreateTable
CREATE TABLE "public"."Restaurant" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "cuisine" "public"."Cuisine" NOT NULL,
    "foodType" "public"."FoodType" NOT NULL,
    "address" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lon" DOUBLE PRECISION NOT NULL,
    "landmark" TEXT,
    "postalCode" INTEGER NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "phoneNo" TEXT NOT NULL,
    "website" TEXT,
    "alternativePhoneNo" TEXT,
    "imageUrls" TEXT[],
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isKycVerified" BOOLEAN NOT NULL DEFAULT false,
    "kycDocumentType" TEXT,
    "kycDocumentUrl" TEXT,
    "kycSubmittedAt" TIMESTAMP(3),
    "kycVerifiedAt" TIMESTAMP(3),

    CONSTRAINT "Restaurant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Dish" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "price" DOUBLE PRECISION NOT NULL,
    "category" "public"."DishCategory" NOT NULL,
    "foodType" "public"."FoodType" NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "imageUrls" TEXT[],

    CONSTRAINT "Dish_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Dish" ADD CONSTRAINT "Dish_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "public"."Restaurant"("id") ON DELETE CASCADE ON UPDATE CASCADE;
