import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "lucide-react";
import { ToastContext } from "./ToastContext";
import type { ToastType } from "../hooks/useToast";

const TOAST_DURATION = 3000;
const EXIT_DURATION = 250; 

interface ToastState {
  id: number;
  message: string;
  type: ToastType;
}

const toastStyles: Record<ToastType, { border: string; bg: string; text: string; icon: ReactNode }> = {
  success: {
    border: "border-green-300",
    bg: "bg-green-50",
    text: "text-green-700",
    icon: <CheckCircle size={18} className="text-green-500 shrink-0" />,
  },
  error: {
    border: "border-red-300",
    bg: "bg-red-50",
    text: "text-red-700",
    icon: <XCircle size={18} className="text-red-500 shrink-0" />,
  },
  warning: {
    border: "border-yellow-300",
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    icon: <AlertTriangle size={18} className="text-yellow-500 shrink-0" />,
  },
  info: {
    border: "border-blue-300",
    bg: "bg-blue-50",
    text: "text-blue-700",
    icon: <Info size={18} className="text-blue-500 shrink-0" />,
  },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const [leaving, setLeaving] = useState(false);

  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const removeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTimers = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (removeTimerRef.current) {
      clearTimeout(removeTimerRef.current);
      removeTimerRef.current = null;
    }
  };

  const dismiss = useCallback(() => {
    setLeaving(true);
    removeTimerRef.current = setTimeout(() => {
      setToast(null);
      setLeaving(false);
    }, EXIT_DURATION);
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "info") => {
      stopTimers();
      setLeaving(false);
      setToast({ id: Date.now(), message, type });
      hideTimerRef.current = setTimeout(() => {
        dismiss();
      }, TOAST_DURATION);
    },
    [dismiss]
  );

  useEffect(() => {
    return () => stopTimers();
  }, []);

  const handleClose = () => {
    stopTimers();
    dismiss();
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <style>{`
        @keyframes toast-fade-in {
          from { opacity: 0; transform: scale(0.95) translateY(4px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes toast-fade-out {
          from { opacity: 1; transform: scale(1) translateY(0); }
          to { opacity: 0; transform: scale(0.95) translateY(4px); }
        }
        .toast-enter {
          animation: toast-fade-in 0.25s ease-out;
        }
        .toast-exit {
          animation: toast-fade-out ${EXIT_DURATION}ms ease-in forwards;
        }
      `}</style>

      <div className="fixed z-50 flex justify-center px-4 bottom-4 left-0 right-0 sm:bottom-auto sm:top-4 sm:right-4 sm:left-auto sm:justify-end sm:px-0">
        {toast && (
          <div
            key={toast.id}
            className={`w-full max-w-sm sm:w-80 flex items-start gap-2 border ${toastStyles[toast.type].border} ${toastStyles[toast.type].bg} rounded-lg shadow-sm px-4 py-3 ${leaving ? "toast-exit" : "toast-enter"}`}
          >
            {toastStyles[toast.type].icon}
            <p className={`flex-1 text-sm ${toastStyles[toast.type].text}`}>
              {toast.message}
            </p>
            <button onClick={handleClose} aria-label="Tutup notifikasi" className={`shrink-0 ${toastStyles[toast.type].text} opacity-60 hover:opacity-100`}>
              <X size={16} />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}