"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SHOW_BACK_AFTER_PX = 120;

/** Hiện nút khi cuộn xuống; đưa người dùng về mốc đầu tiên của lịch sắp tới. */
export function useScheduleScroll(active: boolean) {
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const firstMilestoneRef = useRef<HTMLDivElement>(null);
  const [showBack, setShowBack] = useState(false);

  const scrollTop = useCallback((behavior: ScrollBehavior = "smooth") => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior });
  }, []);

  const jumpFirstMilestone = useCallback(() => {
    const container = scrollBodyRef.current;
    const target = firstMilestoneRef.current;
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
    let scrollFrame = 0;
    const update = () => {
      const passed = container.scrollTop > SHOW_BACK_AFTER_PX;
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

  return { scrollBodyRef, heroRef, firstMilestoneRef, showBack, scrollTop, jumpFirstMilestone };
}
