// user info
export interface OrderUserInfo {
  address: {
    id: string;
    userId: string;
    label: string;
    lat: number;
    lon: number;
    landmark: string | null;
    postalCode: number;
    address: string;
    city: string;
    state: string;
    country: string;
    isDefault: boolean;
  };
  id: string;
  email: string;
  authId: string;
  name: string;
  phoneNo: string;
  alternativePhoneNo: string | null;
  profileImg: string | null;
  ongoingOrder: boolean;
}
// order products info

export interface OrderProductInfo {
  id: string;
  orderId: string;
  restaturantId: string;
  previewImg: string;
  name: string;
  price: string;
  quantity: string;
}

// restaurant info
export interface OrderRestaurantInfo {
  id: string;
  name: string;
  phoneNo: string;
  profileImage: string;
  address: {
    address: string;
    city: string;
    postalCode: string;
    lat: string;
    lon: string;
  };
}
// partner info

export enum PartnerStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  REQUEST_DELIVERY = "REQUEST_DELIVERY",
  ASSIGNED = "ASSIGNED",
  UNDER_VERIFICATION = "UNDER_VERIFICATION",
  SUSPENDED = "SUSPENDED",
  BLOCKED = "BLOCKED",
}
export interface OrderPartnerInfo {
  id: string;
  authId: string;
  email: string;
  name: string;
  dob: string;
  profileImage: string | null;
  status: PartnerStatus;
  rating: number;
  isLicenseVerified: boolean;
  isBackgroundVerified: boolean;
  isGovIdVerified: boolean;
}

// extra info
export enum SpiceLevel {
  MILD = "mild",
  MEDIUM = "medium",
  HOT = "hot",
  EXTRA_HOT = "extra_hot",
}

export interface OrderExtraInfo {
  addCutlery: boolean;
  note: string;
  spiceLevel: SpiceLevel;
  allergies: string;
  dietPreferences: string;
  saucePreferences: string;
  extraToppings: string;
  removeIngredients: string;
  contactlessDelivery: boolean;
  deliveryInstructions: string;
  ecoFriendlyPackaging: boolean;
  separatePackaging: boolean;
  occasionNote: string;
}
// order verification
export interface OrderVerificationInfo {
  id: string;
  otp: string;
  verifiedByRestaurant: boolean;
  verifiedByUser: boolean;
}

// payment types
export enum PaymentMode {
  UPI = "UPI",
  COD = "COD",
}

export enum PromoCodeType {
  PERCENTAGE = "PERCENTAGE",
  FLAT = "FLAT",
}
export interface OrderPaymentInfo {
  id: string;
  paymentMode: PaymentMode;
  amount: {
    subtotal: number;
    discount: number;
    taxes: number;
    deliveryFee: number;
    tip: number;
    total: number;
  };
  promocode?: {
    id: string;
    code: string;
    discountValue: number;
    type: PromoCodeType;
    note: string;
    TC: string;
  };
  isDone: boolean;
  isVerified: boolean;
}

// status
export enum OrderStatus {
  CREATED = "CREATED",
  ACCEPTED_BY_RESTAURANT = "ACCEPTED_BY_RESTAURANT",
  REJECTED_BY_RESTAURANT = "REJECTED_BY_RESTAURANT",
  ORDER_READY = "ORDER_READY",
  USER_CANCELLED = "USER_CANCELLED",
  DRIVER_CANCELLED = "DRIVER_CANCELLED",
  ORDER_PICKED = "ORDER_PICKED",
  ORDER_VERIFIED = "ORDER_VERIFIED",
  ORDER_DELIVERED = "ORDER_DELIVERED",
  ORDER_FINISHED = "ORDER_FINISHED",
  ORDER_FAILED = "ORDER_FAILED",
}
// complete

export interface Order {
  id: string;
  status: OrderStatus;
  userId: string;
  requestId: string;
  restaurantId: string;
  partnerId: string | null;
  paymentId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
