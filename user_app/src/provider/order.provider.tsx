import { useAuthStore } from "@/store/authStore";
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
  const { user } = useAuthStore();
  const gatewayUrl = import.meta.env.VITE_PUBLIC_GATEWAY_URL;

  useEffect(() => {
    if (!user?.id || !gatewayUrl) return;

    if (!socketRef.current) {
      socketRef.current = io(`${gatewayUrl}?userId=${user.id}`, {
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
  }, [user?.id, gatewayUrl]); 

  const value = useMemo(
    () => ({ socket: socketRef.current }),
    [socketRef.current]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}
