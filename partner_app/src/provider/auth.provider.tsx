import React, { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
export default function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { isSignedIn, isLoaded, getToken } = useAuth();
  const { getProfile } = useAuthStore();
  useEffect(() => {
    const handleUser = async () => {
      if (!isLoaded) return;
      if (!isSignedIn) {
        navigate("/auth");
      } else {
        const token = await getToken();
        const profile = await getProfile(token);
        if (
          !profile ||
          profile === null ||
          profile.address === null ||
          profile.vehicle === null
        )
          navigate("/profile?error=MISSING_DETAILS");
      }
    };
    handleUser();
  }, [isLoaded, isSignedIn]);
  return <>{children}</>;
}
