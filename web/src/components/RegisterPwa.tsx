"use client";

import { useEffect } from "react";

/** Đăng ký SW khi production (Serwist build ra public/sw.js). */
export default function RegisterPwa() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      /* bỏ qua nếu SW không khả dụng */
    });
  }, []);
  return null;
}
