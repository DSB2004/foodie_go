import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import { useAuth } from "@clerk/clerk-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "./ui/skeleton";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";
export const Navbar = () => {
  const navigate = useNavigate();
  const { getTotalItems } = useCartStore();
  const { user, getProfile } = useAuthStore();
  const { signOut, isSignedIn, isLoaded, getToken } = useAuth();

  const cartItems = getTotalItems();

  const handleLogout = async () => {
    await signOut();
    navigate("/auth");
  };

  useEffect(() => {
    const fetchUser = async () => {
      if (!isSignedIn) return;
      const token = await getToken();
      await getProfile(token);
    };
    fetchUser();
  }, [isSignedIn, getProfile]);

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary" />
            <span className="text-2xl font-bold text-foreground">FoodieGo</span>
          </Link>

          <div className="flex items-center gap-4">
            {!isSignedIn ? (
              <>
                <Button
                  disabled={!isLoaded}
                  variant="outline"
                  onClick={() => navigate("/auth")}
                >
                  Sign In
                </Button>
                <Button disabled={!isLoaded} onClick={() => navigate("/auth")}>
                  Sign Up
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                {!user || user === null ? (
                  <>
                    <Skeleton className="h-10 w-10 rounded-full bg-muted-foreground"></Skeleton>
                  </>
                ) : (
                  <Avatar>
                    <AvatarImage src={user.profileImg} alt="@shadcn" />
                  </Avatar>
                )}
                <Button
                  disabled={!isLoaded}
                  variant="ghost"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
