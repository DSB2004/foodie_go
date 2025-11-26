"use client";

import { useProfileStore } from "@/store/profile.store";
import { useAuth } from "@clerk/nextjs";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ReactNode } from "react";
import { io, Socket } from "socket.io-client";

interface OrderContextType {
  socket: Socket | null;
}

const OrderContext = createContext<OrderContextType>({
  socket: null,
});

export const useOrderSocket = () => useContext(OrderContext);

export default function OrderProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const { restaurant } = useProfileStore();
  const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_SERVICE_URL;
  useEffect(() => {
    if (!restaurant || !restaurant.restaurant) return;

    if (!gatewayUrl) {
      console.error("❌ NEXT_PUBLIC_GATEWAY_SERVICE_URL is missing");
      return;
    }

    const socketInstance = io(
      gatewayUrl + `?userId=${restaurant.restaurant.id}`,
      {
        transports: ["websocket"],
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
      }
    );

    setSocket(socketInstance);

    socketInstance.on("connect", () => {
      console.log("✅ Socket connected:", socketInstance.id);
    });

    socketInstance.on("disconnect", () => {
      console.log("❌ Socket disconnected");
    });

    return () => {
      socketInstance.disconnect();
    };
  }, [gatewayUrl, restaurant]);

  const value = useMemo(() => ({ socket }), [socket]);

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}
