import { BadRequestException, Injectable } from '@nestjs/common';
import { DecodedTokenType, UserDecodedToken } from '@rba_service/types';
import { Restaurant } from '@rba_service/restaurant';
import { db } from 'src/lib/prisma';
import { Payment } from '@rba_service/payment';
import { CheckoutDto } from './cart.dto';
import { BillingResponse } from '@rba_service/protos';

interface CartItem {
  dishId: string;
  quantity: number;
}

@Injectable()
export class CartService {
  constructor(
    private readonly restaurant: Restaurant,
    private readonly payment: Payment,
  ) {}

  async getCart({ user }: { user: UserDecodedToken }) {
    console.log(user);
    const exist = await db.user.findUnique({
      where: { authId: user.authId },
    });

    if (!exist) {
      throw new BadRequestException({ message: "User doesn't exist" });
    }

    // 2. Fetch cart
    const cart = await db.cart.findUnique({
      where: { userId: exist.id },
      include: { product: true }, // assuming product has dishId and quantity
    });

    if (!cart || cart.product.length === 0) {
      throw new BadRequestException({ message: 'Cart not found or empty' });
    }

    // 3. Fetch product details from restaurant service
    const products = await this.restaurant.getProduct({
      products: cart.product.map((ele) => ({ id: ele.dishId })),
    });

    // 4. Map cart items to include quantity and single price
    const cartWithPricing = cart.product
      .map((item) => {
        const productInfo = products.productPricing.find(
          (p) => p.id === item.dishId,
        );
        if (!productInfo) return null;

        const quantity = item.quantity ?? 1; // default to 1 if not stored
        const singlePrice = productInfo.price;
        const totalPrice = singlePrice * quantity;

        return {
          dishId: item.dishId,
          name: productInfo.name,
          description: productInfo.description,
          previewImg: productInfo.previewImg,
          quantity,
          singlePrice,
          totalPrice,
          category: productInfo.category,
          foodType: productInfo.foodType,
          isAvailable: productInfo.isAvailable,
          restaurantId: productInfo.restaurantId,
        };
      })
      .filter((ele) => ele !== null);

    // 5. Calculate total cart price
    const total = cartWithPricing.reduce(
      // @ts-ignore
      (sum, item) => sum + item.totalPrice,
      0,
    );

    return {
      message: 'Cart found',
      cart: cartWithPricing,
      total,
    };
  }

  async updateCart({
    user,
    cartItems,
  }: {
    user: UserDecodedToken;
    cartItems: CartItem[];
  }) {
    const exist = await db.user.findUnique({
      where: { authId: user.authId },
    });

    if (!exist) {
      throw new BadRequestException({ message: "User doesn't exist" });
    }

    // Fetch existing cart
    let cart = await db.cart.findUnique({
      where: { userId: exist.id },
      include: { product: true }, // include existing products
    });

    if (!cart) {
      cart = await db.cart.create({
        data: { userId: exist.id },
        include: { product: true },
      });
    }

    const productIds = cartItems.map((i) => ({ id: i.dishId }));
    const products = await this.restaurant.getProduct({ products: productIds });

    const existingRestaurantId =
      cart.product.length > 0
        ? await this.restaurant
            .getProduct({
              products: cart.product.map((p) => ({ id: p.dishId })),
            })
            .then((res) => res.productPricing[0].restaurantId)
        : null;

    for (const item of cartItems) {
      const productInfo = products.productPricing.find(
        (p) => p.id === item.dishId,
      );
      if (!productInfo) {
        throw new BadRequestException(`Dish ${item.dishId} not found`);
      }

      if (
        existingRestaurantId &&
        productInfo.restaurantId !== existingRestaurantId
      ) {
        throw new BadRequestException(
          'All items in the cart must belong to the same restaurant',
        );
      }
    }

    for (const item of cartItems) {
      const existingItem = await db.cartProduct.findUnique({
        where: { cartId_dishId: { cartId: cart.id, dishId: item.dishId } },
      });

      if (existingItem) {
        if (item.quantity <= 0) {
          await db.cartProduct.delete({
            where: { id: existingItem.id },
          });
        } else {
          await db.cartProduct.update({
            where: { id: existingItem.id },
            data: { quantity: item.quantity },
          });
        }
      } else {
        if (item.quantity > 0) {
          await db.cartProduct.create({
            data: {
              cartId: cart.id,
              dishId: item.dishId,
              quantity: item.quantity,
            },
          });
        }
      }
    }

    const res = await this.getCart({ user });
    return { message: 'Cart updated', cart: res.cart, total: res.total };
  }

  async checkout({
    user,
    data,
  }: {
    user: UserDecodedToken;
    data: CheckoutDto;
  }) {
    const u = await db.user.findUnique({
      where: {
        authId: user.authId,
      },
    });
    if (!u) throw new BadRequestException({ message: 'User not found' });
    const res = await this.getCart({ user });
    const cartItems = res.cart.filter((ele) => ele && ele !== null);
    const restaurantId = cartItems[0].restaurantId;
    if (!cartItems || cartItems.length === 0) {
      throw new BadRequestException({ message: 'Cart is empty' });
    }

    const bill = await this.payment.getBillingInfo({
      products: cartItems.map((ele) => {
        return {
          productId: ele?.dishId || '',
          quantity: ele?.quantity || 0,
        };
      }),
      userId: u?.id,
      restaurantId,
      ...data,
    });

    return {
      message: 'Checkout ready',
      cart: cartItems,
      bill: bill.bill as {
        amount: number;
        tax: number;
        platformFee: number;
        partnerFee: number;
        tip: number;
        total: number;
      },
    };
  }
}
