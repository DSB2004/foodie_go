import axios from "axios";

const RESTAURANT_SERVICE_URL = process.env.RESTAURANT_SERVICE_URL;

export const ProfileAPI = axios.create({
  baseURL: RESTAURANT_SERVICE_URL + "/restaurant",
});
