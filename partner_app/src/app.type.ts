export interface OrderDetails {
  order: {
    id: string;
    status: string;
    userId: string;
    requestId: string;
    partnerId?: string | undefined;
    paymentId?: string | undefined;
    restaurantId: string;
    createdAt: string;
    addressId: string;
    orderVerification: {
      verifiedByRestaurant: boolean;
      verifiedByUser: boolean;
    };
  };

  pickup: {
    id: string;
    name: string;
    description?: string | undefined;
    phoneNo: string;
    alternativePhoneNo?: string | undefined;
    address: {
      address: string;
      city: string;
      lat: string;
      long: string;
      postalCode: string;
      state: string;
      country: string;
    };
  };

  dropoff: {
    id: string;
    name: string;
    phone: string;
    profileImg?: string | undefined;
    address: {
      label: string;
      lat: string;
      lon: string;
      landmark?: string | undefined;
      postalCode: string;
      address: string;
      city: string;
      state: string;
      country: string;
    };
    altPhone: { phone: string }[];
  };
  payment: Payment;
  products: {
    quantity: number | undefined;
    id: string;
    name: string;
    description: string;
    previewImg: string;
    createdAt: string;
    updatedAt: string;
    restaurantId: string;
    price: number;
    category: string;
    foodType: string;
    isAvailable: boolean;
  }[];
}

export interface Order {
  id: string;
  status: string;
  userId: string;
  requestId: string;
  partnerId?: string | undefined;
  paymentId?: string | undefined;
  products: {
    productId: string;
    quantity: number;
  }[];
  restaurantId: string;
  createdAt: string;
  addressId: string;
}

export interface OrderResponse {
  message: string;
  orders: {
    message: string;
    order: Order;
    id: string;
    requestId: string;
    createdAt: Date;
    updatedAt: Date;
    partnerId: string | null;
  }[];
}

export enum OrderStatus {
  CREATED = "CREATED",
  ACCEPTED_BY_RESTAURANT = "ACCEPTED_BY_RESTAURANT",
  CANCELLED_BY_RESTAURANT = "CANCELLED_BY_RESTAURANT",
  ORDER_READY = "ORDER_READY",

  RESTAURANT_VERIFIED = "RESTAURANT_VERIFIED",

  USER_VERIFIED = "USER_VERIFIED",

  ORDER_PICKED = "ORDER_PICKED",
  ORDER_DELIVERED = "ORDER_DELIVERED",
}

export interface Payment {
  id: string;
  requestId: string;
  orderId: string;
  paymentOrderId: string;
  restaurantId: string;
  userId: string;
  verified: boolean;
  paymentMethod: string; // add more if you support more types later
  amount: number;
  tax: number;
  platformFee: number;
  partnerFee: number;
  tip: number;
  total: number;
  status: string; // extend if needed
  createdAt: string; // or `Date` based on your API
  updatedAt: string; // or `Date`
}
