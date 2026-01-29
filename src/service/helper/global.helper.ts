import type { AxiosError } from "axios";

export const COOKIE_EXPIRE_MINUTES = 15 / (24 * 60); 

export const getErrorMessage = (error: unknown): string => {
  if (error && typeof error === "object" && "response" in error) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return axiosError.response?.data?.message || "Something went wrong";
  }
  return "Something went wrong";
};
