import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { toast } from "sonner";
import { useAuthStore } from "@/store/authStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PaymentAnimation } from "@/components/PaymentAnimation";
import { useCart } from "@/provider/cart.provider";

export default function Checkout() {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const { user, getProfile } = useAuthStore();
  const { clearCart } = useCart();

  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [checkoutData, setCheckoutData] = useState<any>(null);

  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(false);
  const [tip, setTip] = useState(10);

  const [openPayment, setOpenPayment] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Set default address when user loads
  useEffect(() => {
    if (!user || !user.addresses) return;

    if (user.addresses.length === 0) {
      setSelectedAddress(null); // no addresses
    } else {
      const defaultAddress =
        user.addresses.find((a) => a.isDefault)?.id || user.addresses[0].id;
      setSelectedAddress(defaultAddress);
    }
  }, [user]);

  useEffect(() => {
    const handleFetch = async () => {
      const token = await getToken();
      await getProfile(token);
    };
    handleFetch();
  }, []);

  // Fetch checkout data
  useEffect(() => {
    const fetchCheckout = async () => {
      if (!selectedAddress) return;

      setLoadingProgress(true);
      try {
        const token = await getToken();
        const response = await axios.post(
          `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/cart/checkout`,
          { tip, addressId: selectedAddress },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCheckoutData(response.data);
      } catch (err: any) {
        toast.error("No cart found");
        navigate("/");
      } finally {
        setLoadingInitial(false);
        setLoadingProgress(false);
      }
    };

    if (user && selectedAddress) fetchCheckout();
  }, [user, selectedAddress, tip]);

  const handlePlaceOrder = useCallback(async () => {
    const { cart } = checkoutData;
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }
    if (cart.length === 0) {
      toast.error("Empty cart found");
      navigate("/");
      return;
    }

    setOpenPayment(true);
    setPaymentProcessing(true);

    try {
      const token = await getToken();
      const restaurantId = cart[0].restaurantId;
      if (!restaurantId) {
        toast.error("Error checking out");
        return;
      }

      await axios.post(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/order`,
        { addressId: selectedAddress, restaurantId, paymentMethod, tip },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      await new Promise((resolve) => setTimeout(resolve, 5000));
      setPaymentProcessing(false);
      toast.success("Payment successful! Order placed.");
      clearCart();
      await new Promise((resolve) => setTimeout(resolve, 2000));
      navigate(`/orders`);
    } catch (err) {
      console.error(err);
      setPaymentProcessing(false);
      toast.error("Payment failed. Please try again.");
      setOpenPayment(false);
    }
  }, [tip, paymentMethod, selectedAddress, checkoutData]);

  if (user && user.addresses.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <p className="text-lg font-semibold">
          Please add a delivery address to proceed
        </p>
        <Button onClick={() => navigate("/profile")}>Add Address</Button>
      </div>
    );
  }
  if (loadingInitial) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!checkoutData || checkoutData === null) return <></>;
  const { cart, bill: charges } = checkoutData;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto"
        >
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side: Address + Tip + Payment */}
            <div className="col-span-1 space-y-6">
              {/* Address Selection */}
              <div className="bg-card rounded-2xl p-6 border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Delivery Address</h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/profile")}
                  >
                    Manage
                  </Button>
                </div>

                {loadingProgress ? (
                  <div className="space-y-2 animate-pulse">
                    <div className="h-10 w-full bg-gray-200 rounded" />
                    <div className="h-10 w-full bg-gray-200 rounded" />
                  </div>
                ) : (
                  <RadioGroup
                    value={selectedAddress}
                    onValueChange={setSelectedAddress}
                  >
                    <div className="space-y-3">
                      {user?.addresses.map((address) => (
                        <div
                          key={address.id}
                          className="flex items-start gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted/50"
                          onClick={() => setSelectedAddress(address.id)}
                        >
                          <RadioGroupItem value={address.id} id={address.id} />
                          <Label
                            htmlFor={address.id}
                            className="flex-1 cursor-pointer"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <MapPin className="h-4 w-4 text-primary" />
                              <span className="font-semibold">
                                {address.label}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {address.address}, {address.city}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {address.landmark}
                            </p>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                )}
              </div>

              {/* Tip Selection */}
              <div className="bg-card rounded-2xl p-6 border">
                <h2 className="text-xl font-bold mb-4">Tip</h2>
                <div className="flex gap-2">
                  {[10, 20, 25, 50].map((amount) => (
                    <Button
                      key={amount}
                      variant={tip === amount ? "default" : "outline"}
                      onClick={() => setTip(amount)}
                    >
                      ₹{amount}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-card rounded-2xl p-6 border">
                <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  <div className="space-y-3">
                    <div
                      className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer hover:bg-muted/50"
                      onClick={() => setPaymentMethod("COD")}
                    >
                      <RadioGroupItem value="COD" id="cash" />
                      <Label
                        htmlFor="cash"
                        className="flex items-center gap-2 flex-1 cursor-pointer"
                      >
                        💵 <span>Cash on Delivery</span>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* Right Side: Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl p-6 border sticky top-24">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                {loadingProgress ? (
                  <div className="space-y-2 animate-pulse max-h-[60vh] overflow-y-auto">
                    <div className="h-16 w-full bg-gray-200 rounded" />
                    <div className="h-16 w-full bg-gray-200 rounded" />
                  </div>
                ) : (
                  <div className="space-y-4 mb-6 max-h-[60vh] overflow-y-auto">
                    {cart.map((item: any) => (
                      <div
                        key={item.dishId}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={item.previewImg}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            ₹{item.singlePrice} x {item.quantity} = ₹
                            {item.totalPrice}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">
                      ₹{charges.amount ?? 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-semibold">₹{charges.tax ?? 0}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Service Charge
                    </span>
                    <span className="font-semibold">
                      ₹{charges.platformFee ?? 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-semibold">
                      ₹{charges.partnerFee ?? 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tip</span>
                    <span className="font-semibold">₹{tip ?? 0}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-xl">
                      ₹{charges.total ?? 0}
                    </span>
                  </div>
                </div>

                <Button
                  disabled={user?.ongoingOrder ?? true}
                  className="w-full"
                  size="lg"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={openPayment} onOpenChange={setOpenPayment}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Processing Order</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6">
            <PaymentAnimation processing={paymentProcessing} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
