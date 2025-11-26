import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useAuthStore } from "@/store/authStore";

export default function CreateProfile() {
  const navigate = useNavigate();
  const { getToken } = useAuth();

  const [form, setForm] = useState({
    name: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const { createProfile } = useAuthStore();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = await getToken();
      if (!token) {
        navigate("/auth");
      }
      const user = await createProfile(token, form.name, form.phone);
      console.log(user);
      if (!user) {
        toast.error("Something went wrong. Please try again.");
        return;
      }

      toast.success("Profile created successfully!");
      navigate("/"); // redirect to homepage or dashboard
    } catch (error: any) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="h-12 w-12 rounded-full bg-[#FFD54F] mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-[#1E1E1E]">
              Welcome to FoodieGo
            </h1>
            <p className="text-gray-600 mt-2">Let’s complete your profile</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[#1E1E1E]"
              >
                Full Name
              </label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="mt-2 border-gray-200 focus:border-[#FFD54F] focus:ring-[#FFD54F] rounded-2xl"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-[#1E1E1E]"
              >
                Phone Number
              </label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="mt-2 border-gray-200 focus:border-[#FFD54F] focus:ring-[#FFD54F] rounded-2xl"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-[#FFD54F] text-[#1E1E1E] font-semibold rounded-2xl hover:bg-[#ffca28] transition-all shadow-md hover:shadow-lg"
            >
              {loading ? "Creating..." : "Create Profile"}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
