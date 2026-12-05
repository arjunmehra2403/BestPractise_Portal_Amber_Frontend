import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import toast from "react-hot-toast";
import { API_URL } from "@/lib/constants";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  credentials: "include",
});

// Session expire hone par (401) user ko login par bhej deta hai
const baseQuery = async (args, api, extra) => {
  const result = await rawBaseQuery(args, api, extra);
  const url = typeof args === "string" ? args : args.url;
  const isAuthCall = url.startsWith("/auth/");
  if (
    result.error?.status === 401 &&
    !isAuthCall &&
    typeof window !== "undefined"
  ) {
    toast.error("Session expired. Please login again.");
    api.dispatch(baseApi.util.resetApiState());
    window.location.replace("/login");
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery,

  tagTypes: [
    "Me",
    "Adoptions",
    "Feed",
    "Practice",
    "MyPractices",
    "AdminPractices",
    "Users",
    "Audit",
  ],

  endpoints: () => ({}),
});
