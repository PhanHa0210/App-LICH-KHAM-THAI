"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Cuộn lịch và đưa mốc hiện tại về dưới thẻ tuổi thai đang ghim. */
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
    const target = todayRef.current;
    if (!container || !target) {
      scrollTop("smooth");
      return;
    }
    const hero = heroRef.current;
    const card = hero?.querySelector<HTMLElement>(".lk-hero") ?? hero;
    const heroOffset = hero
      ? (card?.getBoundingClientRect().height ?? 0) + (parseFloat(window.getComputedStyle(hero).top) || 0)
      : 0;
    const top =
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop -
      heroOffset - 12;
    container.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [scrollTop]);

  useEffect(() => {
    const container = scrollBodyRef.current;
    container?.scrollTo({ top: 0, behavior: "auto" });
    if (!active || !container) {
      setShowBack(false);
      return;
    }
    const hero = heroRef.current;
    let scrollFrame = 0;
    const update = () => {
      const target = todayRef.current;
      const card = hero?.querySelector<HTMLElement>(".lk-hero-float.is-visible .lk-hero");
      const containerTop = container.getBoundingClientRect().top;
      const visibleTop = card
        ? Math.max(containerTop, card.getBoundingClientRect().bottom)
        : containerTop;
      const passed =
        !!target &&
        target.getBoundingClientRect().bottom < visibleTop + 8;
      setShowBack((prev) => (prev === passed ? prev : passed));
    };
    const onScroll = () => {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(() => { scrollFrame = 0; update(); });
      }
    };

    update();
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(scrollFrame);
      container.removeEventListener("scroll", onScroll);
    };
  }, [active]);

  return { scrollBodyRef, heroRef, todayRef, showBack, scrollTop, jumpToday };
}
