"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { LoadingContext } from "@/hooks/useLoadingOverlay";
import LoadingSpinner from "./LoadingSpinner";

const FADE_OUT_MS = 180;

export default function LoadingProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<Map<symbol, string>>(new Map());
  const [lastMessage, setLastMessage] = useState("");
  const [exiting, setExiting] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const active = requests.size > 0;
  const visible = active || exiting;
  const message = Array.from(requests.values()).at(-1) ?? lastMessage;

  const begin = useCallback((label: string) => {
    const id = Symbol();
    setLastMessage(label);
    setExiting(true);
    setRequests((current) => new Map(current).set(id, label));
    return () => setRequests((current) => {
      const next = new Map(current);
      next.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    if (active || !exiting) return;
    const timeout = window.setTimeout(() => setExiting(false), FADE_OUT_MS);
    return () => window.clearTimeout(timeout);
  }, [active, exiting]);

  useEffect(() => {
    if (!visible) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.documentElement.style.overflow;
    const surface = surfaceRef.current;
    overlayRef.current?.focus({ preventScroll: true });
    surface?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      surface?.removeAttribute("inert");
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [visible]);

  return (
    <LoadingContext.Provider value={begin}>
      <div ref={surfaceRef} className="lk-app-surface" aria-hidden={visible || undefined}>
        {children}
      </div>
      <div
        ref={overlayRef}
        className={`lk-loading-overlay${active ? " is-active" : ""}`}
        hidden={!visible}
        role="dialog"
        aria-modal="true"
        aria-label="Đang xử lý"
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key === "Tab") event.preventDefault();
        }}
      >
        <div className="lk-loading-center" role="status" aria-live="polite" aria-atomic="true">
          <div className="lk-loading-wheel"><LoadingSpinner /></div>
          <p>{message}</p>
          <span>Mẹ chờ một chút nhé…</span>
        </div>
      </div>
    </LoadingContext.Provider>
  );
}
