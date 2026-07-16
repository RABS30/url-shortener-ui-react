import { useContext } from "react";
import { ToastContext} from "../context/ToastContext";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

export default function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast harus dipakai di dalam ToastProvider");
  }
  return context;
}