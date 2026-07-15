import axios from "axios";
import type { ApiResponse } from "./types";

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const apiErr = error.response?.data as ApiResponse;
    return apiErr?.message || "Terjadi kesalahan pada server";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Terjadi kesalahan koneksi atau sistem";
};