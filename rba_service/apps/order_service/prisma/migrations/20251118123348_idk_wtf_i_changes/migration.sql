-- CreateEnum
CREATE TYPE "SpiceLevel" AS ENUM ('MILD', 'MEDIUM', 'HOT', 'EXTRA_HOT');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('CREATED', 'ACCEPTED_BY_RESTAURANT', 'CANCELLED_BY_RESTAURANT', 'ORDER_READY', 'USER_CANCELLED', 'DRIVER_CANCELLED', 'ORDER_PICKED', 'ORDER_VERIFIED', 'ORDER_DELIVERED', 'ORDER_FINISHED');

-- CreateTable
CREATE TABLE "OrderExtraInfo" (
    "id" TEXT NOT NULL,
    "addCutlery" BOOLEAN NOT NULL DEFAULT false,
    "orderId" TEXT NOT NULL,
    "note" TEXT NOT NULL,
    "spiceLevel" "SpiceLevel" NOT NULL,
    "allergies" TEXT NOT NULL,
    "dietPreferences" TEXT NOT NULL,
    "saucePreferences" TEXT NOT NULL,
    "extraToppings" TEXT NOT NULL,
    "removeIngredients" TEXT NOT NULL,
    "contactlessDelivery" BOOLEAN NOT NULL DEFAULT false,
    "deliveryInstructions" TEXT NOT NULL,
    "ecoFriendlyPackaging" BOOLEAN NOT NULL DEFAULT false,
    "separatePackaging" BOOLEAN NOT NULL DEFAULT false,
    "occasionNote" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrderExtraInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderVerification" (
    "id" TEXT NOT NULL,
    "restaurantOtp" TEXT NOT NULL,
    "userOtp" TEXT NOT NULL,
    "verifiedByRestaurant" BOOLEAN NOT NULL DEFAULT false,
    "verifiedByUser" BOOLEAN NOT NULL DEFAULT false,
    "orderId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrderVerification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderProduct" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "orderId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrderProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "status" "OrderStatus" NOT NULL DEFAULT 'CREATED',
    "userId" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "partnerId" TEXT,
    "paymentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OrderExtraInfo_orderId_key" ON "OrderExtraInfo"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "OrderVerification_orderId_key" ON "OrderVerification"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "OrderProduct_orderId_key" ON "OrderProduct"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "Order_requestId_key" ON "Order"("requestId");

-- AddForeignKey
ALTER TABLE "OrderExtraInfo" ADD CONSTRAINT "OrderExtraInfo_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderVerification" ADD CONSTRAINT "OrderVerification_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderProduct" ADD CONSTRAINT "OrderProduct_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
