import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuth, useSignIn, useSignUp } from "@clerk/clerk-react";
import { useAuthStore } from "@/store/auth.store";
import { Loader2 } from "lucide-react";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const {
    isLoaded: signInLoaded,
    signIn,
    setActive: setSignInActive,
  } = useSignIn();
  const {
    isLoaded: signUpLoaded,
    signUp,
    setActive: setSignUpActive,
  } = useSignUp();
  const { getProfile } = useAuthStore();

  const { isSignedIn } = useAuth();
  const [params] = useSearchParams();
  const redirectParam = params.get("redirect");

  const { getToken } = useAuth();
  const [isLoading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!signInLoaded || !signUpLoaded) {
      toast.error("Please wait, Clerk is loading...");
      return;
    }

    try {
      setLoading(true);
      if (!isSignedIn) {
        if (isLogin) {
          const result = await signIn.create({
            identifier: formData.email,
            password: formData.password,
          });

          if (result.status === "complete") {
            await setSignInActive({ session: result.createdSessionId });
            toast.success("Welcome back!");
          } else {
            toast.error("Login incomplete, please check credentials.");
          }
        } else {
          await signUp.create({
            emailAddress: formData.email,
            password: formData.password,
          });
          toast.success("Account created! .");
        }
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.errors?.[0]?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSignedIn) {
      const handleRedirect = async () => {
        const token = await getToken();
        const profile = await getProfile(token);
        if (profile) navigate(redirectParam ? redirectParam : "/");
        else if (redirectParam) {
          navigate(`/profile/edit?redirect=${redirectParam}`);
        } else {
          navigate(`/profile/edit`);
        }
      };
      handleRedirect();
    }
  }, [isSignedIn, redirectParam]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-background rounded-2xl shadow-lg p-8 border">
          <div className="text-center mb-8">
            <div className="h-12 w-12 rounded-full bg-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-foreground">FoodieGo</h1>
            <p className="text-muted-foreground mt-2">
              {isLogin ? "Welcome back!" : "Create your account"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
                className="mt-1"
              />
            </div>

            <Button type="submit" className="w-full">
              {isLogin ? "Sign In" : "Sign Up"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              disabled={isLoading || !signInLoaded || !signUpLoaded}
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-primary hover:underline"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  {isLogin
                    ? "Don't have an account? Sign up"
                    : "Already have an account? Sign in"}
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
