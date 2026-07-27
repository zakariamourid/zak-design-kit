"use client";

import React, { createContext, useContext, useCallback } from "react";
import { toast as sonnerToast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

// ---------------------------------------------------------------------------
// Types (Preserved for backwards compatibility)
// ---------------------------------------------------------------------------

type ToastVariant = "ok" | "warn" | "error";

interface ToastOptions {
  message: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastContextValue {
  toast: (opts: ToastOptions) => void;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const ToastContext = createContext<ToastContextValue | null>(null);

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside <ToastProvider>");
  }
  return ctx;
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function ToastProvider({ children }: { children?: React.ReactNode }) {
  const toast = useCallback(({ message, variant = "ok", duration }: ToastOptions) => {
    const opts = duration ? { duration } : undefined;
    if (variant === "error") {
      sonnerToast.error(message, opts);
    } else if (variant === "warn") {
      sonnerToast.warning(message, opts);
    } else {
      sonnerToast.success(message, opts);
    }
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* 
        Inject the Sonner Toaster here so we don't have to modify layout.tsx 
        more than necessary. Position top-right to match old layout.
      */}
      <Toaster position="top-right" richColors closeButton />
    </ToastContext.Provider>
  );
}
