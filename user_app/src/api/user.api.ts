import axios from "axios";

const USER_API = import.meta.env.VITE_PUBLIC_SEARCH_URL;

export const UserAPI = axios.create({
  baseURL: `${USER_API}/profile`,
});
