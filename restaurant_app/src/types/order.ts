import { PaginatedResponse } from "./common";

export interface Order {
  status: OrderStatus;
  products: {
    productId: string;
    quantity: number;
  }[];
  id: string;
  requestId: string;
  createdAt: Date;
  updatedAt: Date;
  restaurantId: string;
}
export interface ListOrdersResponse extends PaginatedResponse {
  orders: Order[];
  message: string;
}

export interface GetOrderDetailsResponse {
  message: string;
  id: string;
  requestId: string;
  restaurantId: string;
  createdAt: Date;
  updatedAt: Date;
  status: OrderStatus;
  verification: {
    otp: string;
    restaurantVerified: boolean;
  };
  products: {
    id: string;
    restaurantId: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    description: string | null;
    previewImg: string;
    price: number;
    category: string;
    foodType: string;
    isAvailable: boolean;
    quantity: number;
  }[];
}

export enum OrderStatus {
  CREATED = "CREATED",
  ACCEPTED_BY_RESTAURANT = "ACCEPTED_BY_RESTAURANT",
  CANCELLED_BY_RESTAURANT = "CANCELLED_BY_RESTAURANT",
  ORDER_READY = "ORDER_READY",
  USER_CANCELLED = "USER_CANCELLED",
  DRIVER_CANCELLED = "DRIVER_CANCELLED",
  ORDER_PICKED = "ORDER_PICKED",
  ORDER_VERIFIED = "ORDER_VERIFIED",
  ORDER_DELIVERED = "ORDER_DELIVERED",
  ORDER_FINISHED = "ORDER_FINISHED",
}

export const OrderRank: Record<OrderStatus, number> = {
  [OrderStatus.CREATED]: 0,

  [OrderStatus.ACCEPTED_BY_RESTAURANT]: 1,
  [OrderStatus.CANCELLED_BY_RESTAURANT]: 1,

  [OrderStatus.ORDER_READY]: 2,

  [OrderStatus.ORDER_PICKED]: 3,

  [OrderStatus.ORDER_VERIFIED]: 3,

  [OrderStatus.ORDER_DELIVERED]: 4,

  [OrderStatus.ORDER_FINISHED]: 5,

  // User / Driver cancellations
  [OrderStatus.USER_CANCELLED]: 99,
  [OrderStatus.DRIVER_CANCELLED]: 99,
};
