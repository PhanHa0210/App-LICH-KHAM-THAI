"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Về đầu tab lịch, và hiện nút khi đã kéo qua mốc tuần hiện tại. */
export function useScheduleScroll(active: boolean) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  const [showBack, setShowBack] = useState(false);

  const scrollTop = useCallback((behavior: ScrollBehavior = "smooth") => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior });
  }, []);

  const jumpToday = useCallback(() => {
    const container = scrollBodyRef.current;
    const target = todayRef.current ?? heroRef.current;
    if (!container || !target) {
      scrollTop("smooth");
      return;
    }
    const top =
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop -
      12;
    container.scrollTo({ top, behavior: "smooth" });
  }, [scrollTop]);

  useEffect(() => {
    const container = scrollBodyRef.current;
    if (!active || !container) {
      setShowBack(false);
      return;
    }
    container.scrollTo({ top: 0, behavior: "auto" });

    const update = () => {
      const target = todayRef.current ?? heroRef.current;
      const passed =
        !!target &&
        target.getBoundingClientRect().bottom < container.getBoundingClientRect().top + 8;
      setShowBack((prev) => (prev === passed ? prev : passed));
    };

    update();
    container.addEventListener("scroll", update, { passive: true });
    return () => container.removeEventListener("scroll", update);
  }, [active]);

  return { scrollBodyRef, heroRef, todayRef, showBack, scrollTop, jumpToday };
}
