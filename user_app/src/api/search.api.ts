import axios from "axios";

const SEARCH_API = import.meta.env.VITE_PUBLIC_SEARCH_URL;

export const SearchAPI = axios.create({
  baseURL: `${SEARCH_API}/restaurants`,
});
