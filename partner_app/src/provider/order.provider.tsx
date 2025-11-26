import { useAuthStore } from "@/store/auth.store";
import { useAuth } from "@clerk/clerk-react";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  ReactNode,
} from "react";
import { io, Socket } from "socket.io-client";

interface OrderContextType {
  socket: Socket | null;
}

const OrderContext = createContext<OrderContextType>({
  socket: null,
});

export const useOrderSocket = () => useContext(OrderContext);

export default function OrderProvider({ children }: { children: ReactNode }) {
  const socketRef = useRef<Socket | null>(null);
  const { partner, getProfile } = useAuthStore();
  const gatewayUrl = import.meta.env.VITE_PUBLIC_GATEWAY_URL;
  const { isSignedIn, getToken } = useAuth();
  useEffect(() => {
    console.log(partner, gatewayUrl);
    if (!partner || !partner.id || !gatewayUrl) return;

    if (!socketRef.current) {
      socketRef.current = io(`${gatewayUrl}?userId=${partner.id}`, {
        transports: ["websocket"],
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
      });

      socketRef.current.on("connect", () => {
        console.log("🔗 WebSocket connected:", socketRef.current?.id);
      });

      socketRef.current.on("disconnect", () => {
        console.log("⚠️ WebSocket disconnected");
      });
    }

    return () => {};
  }, [partner, gatewayUrl]);

  const value = useMemo(
    () => ({ socket: socketRef.current }),
    [socketRef.current]
  );

  useEffect(() => {
    if (!isSignedIn) return;
    const handle = async () => {
      const token = await getToken();
      getProfile(token);
    };
    handle();
  }, [isSignedIn]);
  console.log("2312312");
  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}
