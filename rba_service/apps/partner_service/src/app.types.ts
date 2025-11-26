export interface CREATE_USER_BODY {
  name: string;
  dob: string;
  address: string;
  postalCode: number;
  city: string;
  state: string;
  country: string;
  vehicleType: string;
  vehicleNumber: string;
}

export interface CREATE_USER {
  name: string;
  dob: string;
  address: string;
  postalCode: number;
  city: string;
  state: string;
  country: string;
  vehicleType: string;
  vehicleNumber: string;
  authId: string;
  email: string;
}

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
    orderVerification: any;
  };

  pickup: {
    id: string;
    name: string;
    description?: string | undefined;
    phoneNo: string;
    alternativePhoneNo?: string | undefined;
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

  payment:
    | {
        paymentMethod: 'UPI' | 'COD';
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
      }
    | undefined;
}
