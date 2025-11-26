// utils/apiRequest.ts
import { cookies } from "next/headers";
import { createServerAxios } from "@/utils/serverAxios";

/**
 * Creates an Axios-like helper that automatically:
 * - reads tokens from cookies
 * - refreshes access tokens if expired
 * - sets new cookies when refreshed
 * - provides .get, .post, .put, .delete methods
 */

async function request<T = any>(
  method: "get" | "post" | "put" | "delete" | "patch",
  endpoint: string,
  data?: any
): Promise<T> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const refreshToken = cookieStore.get("refreshToken")?.value;

  const Axios = await createServerAxios(accessToken, refreshToken);

  const res = await (Axios as any)[method](endpoint, data);
  const newAccessToken = (res as any)._newAccessToken;

  // ✅ Automatically update cookie if token was refreshed
  if (newAccessToken && newAccessToken !== accessToken) {
    cookieStore.set("accessToken", newAccessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
    });
  }

  return res;
}

// ✅ Define Axios-like shorthand methods
export const apiRequest = {
  get: <T = any>(url: string) => request<T>("get", url),
  post: <T = any>(url: string, data?: any) => request<T>("post", url, data),
  put: <T = any>(url: string, data?: any) => request<T>("put", url, data),
  delete: <T = any>(url: string, data?: any) => request<T>("delete", url, data),
  patch: <T = any>(url: string, data?: any) => request<T>("patch", url, data),
};

export default apiRequest;
