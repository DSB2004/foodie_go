export interface RestaurantIndex {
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

export interface DishIndex {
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
