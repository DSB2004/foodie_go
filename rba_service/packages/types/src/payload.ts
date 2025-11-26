import { Role } from "./verification";

interface PhoneUpdateKafkaPayload {
  role: Role;
  phone: string;
  referenceId: string;
}
export enum PaymentMethod {
  UPI = "UPI",
  CODE = "COD",
}
interface OrderPlacedKafkaPayload {
  cart: {
    dishId: string;
    quantity: number;
  }[];
  userId: string;
  addressId: string;
  restaurantId: string;
  requestId: string;
  tip: number;
  promocodeId?: string;
  paymentMethod: PaymentMethod;
}

interface RestaurantAcceptedKafkaPayload {
  requestId: string;
}

interface RestaurantRejectedKafkaPayload {
  requestId: string;
}

interface OrderReadyKafkaPayload {
  requestId: string;
}

interface OrderDeliveredKafkaPayload {
  requestId: string;
}

interface OrderPickedKafkaPayload {
  requestId: string;
}
interface DriverAcceptedKafkaPayload {
  partnerId: string;
  requestId: string;
}

interface DriverRequestedKafkaPayload {
  requestId: string;
}
interface UserVerifyKafkaPayload {
  requestId: string;
}

interface RestaurantVerifyKafkaPayload {
  requestId: string;
}

interface PaymentInitializedKafkaPayload {
  requestId: string;
  paymentId: string;
  total: number;
  payment: {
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
    status: string;
  };
}

interface PaymentVerifiedKafkaPayload {
  requestId: string;
}

export {
  UserVerifyKafkaPayload,
  RestaurantVerifyKafkaPayload,
  OrderDeliveredKafkaPayload,
  OrderPickedKafkaPayload,
  OrderReadyKafkaPayload,
  PhoneUpdateKafkaPayload,
  OrderPlacedKafkaPayload,
  RestaurantAcceptedKafkaPayload,
  RestaurantRejectedKafkaPayload,
  DriverRequestedKafkaPayload,
  DriverAcceptedKafkaPayload,
  PaymentInitializedKafkaPayload,
  PaymentVerifiedKafkaPayload,
};
