import { createContext } from "react";
import type { ToastContextValue } from "../hooks/useToast";



export const ToastContext = createContext<ToastContextValue | undefined>(undefined);


