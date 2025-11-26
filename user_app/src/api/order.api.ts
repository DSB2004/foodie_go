import axios from "axios";

const ORDER_API = import.meta.env.VITE_PUBLIC_BACKEND_URL;

export const OrderAPI = axios.create({
  baseURL: `${ORDER_API}/order`,
});
