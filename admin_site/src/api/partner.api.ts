"use server";

import axios from "axios";
const ADMIN_SERVICE_URL = process.env.ADMIN_SERVICE_URL;

export const PartnerAPI = axios.create({
  baseURL: ADMIN_SERVICE_URL + "/partner",
});
