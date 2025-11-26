export interface Restaurant {
  id: string;
  name: string;
  previewImg: string;
  cuisines: string[];
  foodTypes: string[];
  address: {
    id: string;
    restaurantId: string;
    postalCode: string;
    address: string;
    city: string;
    state: string;
    lat: string;
    long: string;
    country: string;
    createdAt: string;
    updatedAt: string;
  };
  location: {
    lat: string;
    lon: string;
  };
  keywords: string[];
  isActive: boolean;
  isDisabled: boolean;
  createdAt: string;
  updatedAt: string;
  orgId: string;
  description: string;
  phoneNo: string;
  website: string;
  alternativePhoneNo: string;
}

export interface Dish {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  category: string;
  foodType: string;
  previewImg: string;
  price: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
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
export interface PartnerVehicle {
  vehicleType: string;
  vehicleNumber: string;
  vehicleImage?: string | undefined;
  description: string;
}

export interface Partner {
  id: string;
  phone: string;
  name: string;
  dob: string;
  profileImage?: string | undefined;
  vehicle: PartnerVehicle | undefined;
}
export enum Status {
  STATUS_INITIATED = "INITIATED",
  STATUS_PENDING = "PENDING",
  STATUS_AUTHORIZED = "AUTHORIZED",
  STATUS_CAPTURED = "CAPTURED",
  STATUS_VERIFIED = "UNDER_VERIFICATION",
  STATUS_SUCCESSFUL = "SUCCESSFUL",
  STATUS_FAILED = "FAILED",
  STATUS_CANCELLED = "CANCELLED",
  STATUS_REFUNDED = "REFUNDED",
  UNRECOGNIZED = "UNKNOWN",
}

export interface Payment {
  paymentMethod: "UPI" | "COD";
  id: string;
  promoCodeId: string | null;
  verified: boolean;
  amount: number;
  tax: number;
  platformFee: number;
  partnerFee: number;
  tip: number;
  total: number;
  status: Status;
}
