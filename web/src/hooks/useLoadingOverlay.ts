"use client";

import { createContext, useContext, useEffect } from "react";

export const LoadingContext = createContext<((message: string) => () => void) | null>(null);

export function useLoadingOverlay(active: boolean, message: string) {
  const begin = useContext(LoadingContext);
  if (!begin) throw new Error("LoadingProvider is required");

  useEffect(() => {
    if (active) return begin(message);
  }, [active, message, begin]);
}
