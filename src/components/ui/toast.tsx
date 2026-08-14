import React, { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "info";

export type ToastMessage = {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
};

type ToastContextType = {
  toast: (options: { type?: ToastType; title: string; description?: string }) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ type = "info", title, description }: { type?: ToastType; title: string; description?: string }) => {
      const id = `toast-${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, type, title, description }]);
      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  const success = useCallback((title: string, description?: string) => toast({ type: "success", title, description }), [toast]);
  const error = useCallback((title: string, description?: string) => toast({ type: "error", title, description }), [toast]);
  const info = useCallback((title: string, description?: string) => toast({ type: "info", title, description }), [toast]);

  return (
    <ToastContext.Provider value={{ toast, success, error, info }}>
      {children}
      <aside aria-label="Notifications" aria-live="polite" className="fixed bottom-5 right-5 z-[100] flex max-w-md flex-col gap-2.5 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-float backdrop-blur-md ${
                t.type === "success"
                  ? "border-green-200 bg-green-50/95 text-green-950 dark:border-green-800 dark:bg-green-950/95 dark:text-green-50"
                  : t.type === "error"
                  ? "border-red-200 bg-red-50/95 text-red-950 dark:border-red-800 dark:bg-red-950/95 dark:text-red-50"
                  : "border-border bg-card/95 text-foreground"
              }`}
            >
              {t.type === "success" && <CheckCircle2 className="size-5 shrink-0 text-green-600 dark:text-green-400 mt-0.5" />}
              {t.type === "error" && <AlertCircle className="size-5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />}
              {t.type === "info" && <Info className="size-5 shrink-0 text-primary mt-0.5" />}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-extrabold">{t.title}</p>
                {t.description && <p className="mt-0.5 text-xs opacity-90 leading-5">{t.description}</p>}
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="size-6 -mr-1 -mt-1 grid place-items-center rounded-lg opacity-60 hover:opacity-100 transition-opacity"
                aria-label="Dismiss notification"
              >
                <X className="size-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </aside>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
