import { create } from "zustand";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

export interface Address {
  id: string;
  userId: string;
  label: string;
  lat: string;
  lon: string;
  landmark?: string;
  postalCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  isDefault: boolean;
}
export interface CreateAddress {
  label: string;
  lat: string;
  lon: string;
  landmark?: string;
  postalCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
}

export interface User {
  id: string;
  authId: string;
  name: string;
  phone: string;
  profileImg: string;
  ongoingOrder: boolean;
  addresses: Address[];
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string | null) => void;
  getProfile: (token: string) => Promise<User | null>;
  createProfile: (
    token: string,
    name: string,
    phoneNo: string
  ) => Promise<User | null>;
  deleteAddress: (token: string, id: string) => Promise<void>;
  addAddress: (
    token: string,
    address: CreateAddress
  ) => Promise<Address | null>;
  updateProfile: (
    token: string,
    name: string,
    phoneNo: string
  ) => Promise<User | null>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  setToken: (token) => {
    set({ token, isAuthenticated: !!token });
  },

  getProfile: async (token: string) => {
    if (!token) return null;

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/profile`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status !== 200) {
        console.warn("Profile not found:", res.status);
        return null;
      }

      const user = res.data.user || res.data;

      set({ user });
      return user;
    } catch (err) {
      console.error("Failed to fetch profile:", err);
      return null;
    }
  },
  logout: async () => {
    const { signOut } = useAuth();
    await signOut();
    set({ user: null, token: null, isAuthenticated: false });
  },
  createProfile: async (token: string, name: string, phoneNo: string) => {
    if (!token) return null;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/profile`,
        { name, phoneNo: Number(phoneNo) },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status !== 201 && res.status !== 200) {
        console.warn("Profile creation failed:", res.status);
        return null;
      }

      const user = res.data;
      set({ user });
      return user;
    } catch (err) {
      console.error("Failed to create profile:", err);
      return null;
    }
  },
  updateProfile: async (token: string, name: string, phoneNo: string) => {
    if (!token) return null;

    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/profile`,
        { name, phoneNo: Number(phoneNo) },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status !== 201 && res.status !== 200) {
        console.warn("Profile creation failed:", res.status);
        return null;
      }

      const user = res.data.user || res.data;
      // set({ user });
      console.log(user);
      return user;
    } catch (err) {
      console.error("Failed to create profile:", err);
      return null;
    }
  },
  deleteAddress: async (token: string, id: string) => {
    if (!token) return;

    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/address/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status !== 200) {
        console.warn("Address not found:", res.status);
        return;
      }
    } catch (err) {
      console.error("Failed to fetch profile:", err);
      return;
    }
  },
  addAddress: async (token: string, address: CreateAddress) => {
    if (!token) return;
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/address`,
        address,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status !== 201 && res.status !== 200) {
        console.warn("Address creation failed:", res.status);
        return null;
      }
      return res.data.address;
    } catch (error) {
      console.error("Failed to create address:", error);
      return null;
    }
  },
}));
