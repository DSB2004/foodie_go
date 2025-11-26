import { Request } from "express";

export enum TokenType {
  ACCESS_TOKEN = "access_token",
  REFRESH_TOKEN = "refresh_token",
}

export enum Role {
  USER = "USER",
  RESTAURANT = "RESTAURANT",
  PARTNER = "PARTNER",
}

export interface DecodedTokenType {
  authId: string;
  phone: string;
  role: string;
  type: TokenType;
}

export interface AuthRequest extends Request {
  user: DecodedTokenType;
}

export interface DecodedRestaurantTokenType {
  userRole: string;
  restaurantId: string;
  userId: string;
}
export interface RestaurantAuthRequest extends Request {
  user: DecodedRestaurantTokenType;
}

export interface UserToken extends Request {
  user: UserDecodedToken;
}
export interface UserDecodedToken {
  authId: string;
}
