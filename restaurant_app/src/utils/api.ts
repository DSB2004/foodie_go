export const api = {
  LOGIN: process.env.NEXT_PUBLIC_AUTH_API_URL + "/auth/login",
  OTP_VERIFY: process.env.NEXT_PUBLIC_AUTH_API_URL + "/auth/verify",
  OTP_REGEN: process.env.NEXT_PUBLIC_AUTH_API_URL + "/auth/regenerate-otp",
  CREATE_ADMIN: process.env.NEXT_PUBLIC_AUTH_API_URL + "/auth/create-admin",
  CREATE_ACCOUNT: process.env.NEXT_PUBLIC_AUTH_API_URL + "/auth/add-account",
  GET_ALL_RESTAURANTS:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/restaurant/admin/all",
  ONE_RESTAURANT:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/restaurant/admin/",
  CREATE_RESTAURANT:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/restaurant/admin/create",
  RESTAURANT_ACTIVATION:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/restaurant/admin/activation",
  CREATE_DISH: process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/dish/create",
  KYC_VERIFICATION:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL +
    "/restaurant/admin/bank-details",
  DISH_AVAILABLE:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/dish/availability",
  WORKER_RESTAURANT:
    process.env.NEXT_PUBLIC_RESTAURANT_API_URL +
    "/restaurant/get-worker-restaurant",
  GET_DISH: process.env.NEXT_PUBLIC_RESTAURANT_API_URL + "/dish/",
};
