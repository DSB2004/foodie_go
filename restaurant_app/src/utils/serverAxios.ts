// import axios, { AxiosError, AxiosInstance } from "axios";
// import Cookies from "js-cookie";

// const Axios: AxiosInstance = axios.create({
//   // baseURL: process.env.NEXT_PUBLIC_API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
//   withCredentials: true,
// });

// const token = Cookies.get("accessToken");
// if (token) {
//   Axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
// }

// let isRefreshing = false;
// let failedQueue: {
//   resolve: (token?: string) => void;
//   reject: (err: any) => void;
// }[] = [];

// const processQueue = (error: any, token: string | null = null) => {
//   failedQueue.forEach((prom) => {
//     if (error) {
//       prom.reject(error);
//     } else {
//       prom.resolve(token || undefined);
//     }
//   });
//   failedQueue = [];
// };

// Axios.interceptors.response.use(
//   (res) => res,
//   async (error: AxiosError) => {
//     const ogReq: any = error.config;

//     if (error?.response?.status === 401 && !ogReq._retry) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         })
//           .then((token) => {
//             ogReq.headers["Authorization"] = `Bearer ${token}`;
//             return Axios(ogReq);
//           })
//           .catch((err) => Promise.reject(err));
//       }

//       ogReq._retry = true;
//       isRefreshing = true;

//       try {
//         const ref = await axios.post(
//           process.env.NEXT_PUBLIC_AUTH_API_URL + "auth/refresh-token",
//           {
//             refreshToken: Cookies.get("refreshToken"),
//           }
//         );
//         const { accessToken, refreshToken } = ref.data;

//         Cookies.set("accessToken", accessToken, { expires: 1 });
//         Cookies.set("refreshToken", refreshToken, { expires: 7 });

//         Axios.defaults.headers.common[
//           "Authorization"
//         ] = `Bearer ${accessToken}`;

//         processQueue(null, accessToken);

//         ogReq.headers["Authorization"] = `Bearer ${accessToken}`;
//         return Axios(ogReq);
//       } catch (err) {
//         console.log("refreshToken", Cookies.get("refreshToken"));
//         processQueue(err, null);
//         return Promise.reject(err);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default Axios;

// utils/serverAxios.ts
import axios, { AxiosError, AxiosInstance } from "axios";

export async function createServerAxios(accessToken?: string, refreshToken?: string) {
  const Axios: AxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    withCredentials: true,
  });

  const refreshAccessToken = async () => {
    if (!refreshToken) throw new Error("No refresh token available");

    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_AUTH_API_URL}/auth/refresh-token`,
      { refreshToken },
      { withCredentials: true }
    );

    return res.data; // { accessToken, refreshToken }
  };

  Axios.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const ogReq: any = error.config;

      if (error?.response?.status === 401 && !ogReq._retry) {
        ogReq._retry = true;
        const { accessToken: newAccessToken } = await refreshAccessToken();
        ogReq.headers["Authorization"] = `Bearer ${newAccessToken}`;

        const retryRes = await Axios(ogReq);
        (retryRes as any)._newAccessToken = newAccessToken;
        return retryRes;
      }

      return Promise.reject(error);
    }
  );

  return Axios;
}
