import axios from "axios";

const WORKER_SERVICE_URL = process.env.WORKER_SERVICE_URL;

export const ImageAPI = axios.create({
  baseURL: WORKER_SERVICE_URL + "/image",
});
