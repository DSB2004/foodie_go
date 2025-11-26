import { PaginatedResponse } from "./common";

export interface Dish {
  id: string;
  restaurantId: string;
  name: string;
  description: string | null;
  previewImg: string | null;
  price: number;
  category: any;
  foodType: any;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export interface ListDishesResponse extends PaginatedResponse {
  dishes: Dish[];
  message: string;
}

export enum Cuisine {
  ITALIAN = "ITALIAN",
  CHINESE = "CHINESE",
  INDIAN = "INDIAN",
  MEXICAN = "MEXICAN",
  JAPANESE = "JAPANESE",
  THAI = "THAI",
  AMERICAN = "AMERICAN",
  FRENCH = "FRENCH",
  MEDITERRANEAN = "MEDITERRANEAN",
  KOREAN = "KOREAN",
  VIETNAMESE = "VIETNAMESE",
  SPANISH = "SPANISH",
  GREEK = "GREEK",
  TURKISH = "TURKISH",
  BRAZILIAN = "BRAZILIAN",
  ARGENTINIAN = "ARGENTINIAN",
  CARIBBEAN = "CARIBBEAN",
  LEBANESE = "LEBANESE",
  ETHIOPIAN = "ETHIOPIAN",
  RUSSIAN = "RUSSIAN",
  GERMAN = "GERMAN",
  PERSIAN = "PERSIAN",
  SUSHI = "SUSHI",
  FAST_FOOD = "FAST_FOOD",
  SEAFOOD = "SEAFOOD",
  DESSERTS = "DESSERTS",
  STREET_FOOD = "STREET_FOOD",
  VEGETARIAN = "VEGETARIAN",
  VEGAN = "VEGAN",
}

export enum FoodType {
  VEG = "VEG",
  NON_VEG = "NON_VEG",
  VEGAN = "VEGAN",
}
