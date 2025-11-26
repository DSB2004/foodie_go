import { create } from "zustand";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

export interface Address {
  address: string;
  city: string;
  state: string;
  postalCode: number;
  country: string;
}
export interface Vehicle {
  vehicleNumber: string;
  vehicleType: string;
  vehicleImage: string | null;
}

export interface Partner {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string | null;
  profileImage: string | null;
  createdAt: Date;
  address: Address;
  vehicle: Vehicle;
}

export interface Profile {
  name: string;
  dob: string;
  address: string;
  postalCode: number;
  city: string;
  state: string;
  country: string;
  vehicleType: string;
  description: string;
  vehicleNumber: string;
}

interface AuthStore {
  partner: Partner | null;
  token: string | null;
  isAuthenticated: boolean;
  setToken: (token: string | null) => void;
  getProfile: (token: string) => Promise<Partner | null>;
  upsertProfile: (token: string, data: Profile) => Promise<Partner | null>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  partner: null,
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

      const partner = res.data.partner || res.data;

      set({ partner });
      return partner;
    } catch (err) {
      console.error("Failed to fetch profile:", err);
      return null;
    }
  },
  logout: async () => {
    const { signOut } = useAuth();
    await signOut();
    set({ partner: null, token: null, isAuthenticated: false });
  },
  upsertProfile: async (token: string, data: Profile) => {
    if (!token) return null;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/profile`,
        data,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status !== 201 && res.status !== 200) {
        console.warn("Profile creation failed:", res.status);
        return null;
      }

      const partner = res.data;
      set({ partner });
      return partner;
    } catch (err) {
      console.error("Failed to create profile:", err);
      return null;
    }
  },
}));
