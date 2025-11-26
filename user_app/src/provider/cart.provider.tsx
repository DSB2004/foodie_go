// src/context/CartContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

interface CartItem {
  name: string;

  price: number;
  quantity: number;
  previewImg: string;
  foodType: string;
  category: string;

  dishId: string;
  description: string;

  singlePrice: number;
  totalPrice: number;

  isAvailable: boolean;
  restaurantId: string;
}

interface CartContextType {
  cart: Record<string, CartItem>;
  addOrUpdateItem: (item: CartItem, change?: number) => void;
  fetchCart: () => Promise<void>;
  total: number;
  isUpdating: boolean;
  isLoading: boolean;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const { getToken, isSignedIn } = useAuth();
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [isLoading, setLoading] = useState(false);
  const [isUpdating, setUpdating] = useState(false);
  const clearCart = () => {
    setCart({});
  };
  const fetchCart = async () => {
    try {
      setLoading(true);
      setUpdating(true);
      const token = await getToken();
      if (!token) return;
      const response = await axios.get(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/cart`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const items: CartItem[] = response.data.cart || [];
      const cartMap: Record<string, CartItem> = {};
      items.forEach((item) => {
        cartMap[item.dishId] = item;
      });

      setCart(cartMap);
    } catch (err) {
      // console.error("Failed to fetch cart", err);
    } finally {
      setLoading(false);
      setUpdating(false);
    }
  };

  useEffect(() => {
    if (isSignedIn) {
      fetchCart();
    }
  }, [isSignedIn]);

  const syncCart = async (updatedCart: Record<string, CartItem>) => {
    try {
      setUpdating(true);
      const token = await getToken();
      const items = Object.values(updatedCart).map((item) => ({
        dishId: item.dishId,
        quantity: item.quantity,
      }));
      const response = await axios.post(
        `${import.meta.env.VITE_PUBLIC_BACKEND_URL}/cart`,
        { items },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const _items: CartItem[] = response.data.cart || [];
      const cartMap: Record<string, CartItem> = {};
      _items.forEach((item) => {
        cartMap[item.dishId] = item;
      });
      return cartMap;
    } catch (err) {
      throw err;
    } finally {
      setUpdating(false);
    }
  };

  const addOrUpdateItem = useCallback(
    (item: CartItem, change = 1) => {
      const existing = cart[item.dishId];
      const newQty = existing ? existing.quantity + change : item.quantity;
      const updatedCart = {
        ...cart,
        [item.dishId]: { ...item, quantity: newQty },
      };
      try {
        syncCart(updatedCart);
        setCart(updatedCart);
        return updatedCart;
      } catch (err) {}
    },
    [cart]
  );

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.totalPrice,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        clearCart,
        addOrUpdateItem,
        fetchCart,
        total,
        isLoading,
        isUpdating,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
