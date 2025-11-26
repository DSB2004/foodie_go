import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import OrderTracking from "./pages/OrderTracking";
import CreateProfile from "./pages/createProfile";
import Explore from "./pages/explore";
import { QueryProvider } from "./provider/query.provider";
import { CartProvider } from "./provider/cart.provider";
import OrderProvider from "./provider/order.provider";
import GlobalCart from "./components/CartDialog";

const App = () => (
  <QueryProvider>
    <CartProvider>
      <BrowserRouter>
        <OrderProvider>
          <main className="min-h-screen bg-background">
            <TooltipProvider>
              <Toaster />
              <Sonner />

              <Routes>
                <Route path="/" index element={<Home />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/restaurant/:id" element={<Restaurant />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/profile/edit" element={<CreateProfile />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/orders/:id" element={<OrderTracking />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </TooltipProvider>

            <GlobalCart />
          </main>
        </OrderProvider>
      </BrowserRouter>
    </CartProvider>
  </QueryProvider>
);

export default App;
