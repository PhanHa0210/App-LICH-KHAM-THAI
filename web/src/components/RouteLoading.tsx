"use client";

import { useLoadingOverlay } from "@/hooks/useLoadingOverlay";

export default function RouteLoading({ setup = false }: { setup?: boolean }) {
  useLoadingOverlay(true, setup ? "Đang mở thông tin thai kỳ" : "Đang chuẩn bị lịch khám");
  return <div id="lckt" aria-hidden="true" />;
}
