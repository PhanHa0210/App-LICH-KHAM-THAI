"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const COMPACT_ENTER_OFFSET = 8;
const COMPACT_EXIT_OFFSET = 16;

/** Chỉ đo bố cục lúc kích thước đổi; cuộn chỉ kiểm tra ngưỡng đã lưu. */
export function useStickyHero(
  active: boolean,
  scrollBodyRef: RefObject<HTMLDivElement>,
  heroRef: RefObject<HTMLDivElement>,
) {
  const heroAnchorRef = useRef<HTMLDivElement>(null);
  const [heroCompact, setHeroCompact] = useState(false);

  useEffect(() => {
    setHeroCompact(false);
    const container = scrollBodyRef.current;
    const hero = heroRef.current;
    const anchor = heroAnchorRef.current;
    const card = hero?.querySelector<HTMLElement>(".lk-hero");
    const expanded = card?.querySelector<HTMLElement>(".lk-hero-expanded");
    const condensed = card?.querySelector<HTMLElement>(".lk-hero-condensed");
    if (!active || !container || !hero || !anchor || !card || !expanded || !condensed) return;

    let compact = false;
    let threshold = 0;
    let scrollFrame = 0;
    let resizeFrame = 0;
    let disposed = false;
    const update = () => {
      const next = compact
        ? container.scrollTop > threshold - COMPACT_EXIT_OFFSET
        : container.scrollTop > threshold + COMPACT_ENTER_OFFSET;
      if (next === compact) return;
      compact = next;
      setHeroCompact(next);
    };
    const onScroll = () => {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(() => { scrollFrame = 0; update(); });
      }
    };
    const measure = () => {
      resizeFrame = 0;
      const inset = parseFloat(window.getComputedStyle(hero).top) || 0;
      const style = window.getComputedStyle(card);
      const border = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
      threshold = container.scrollTop + anchor.getBoundingClientRect().top - container.getBoundingClientRect().top - inset;
      const expandedHeight = expanded.getBoundingClientRect().height + border;
      const compactHeight = condensed.getBoundingClientRect().height + border;
      hero.style.setProperty("--lk-hero-expanded-height", `${expandedHeight}px`);
      hero.style.setProperty("--lk-hero-compact-height", `${compactHeight}px`);
      update();
    };
    const onResize = () => {
      if (!resizeFrame) resizeFrame = window.requestAnimationFrame(measure);
    };

    measure();
    const observer = new ResizeObserver(onResize);
    observer.observe(expanded);
    observer.observe(condensed);
    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => { if (!disposed) onResize(); });
    return () => {
      disposed = true;
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      hero.style.removeProperty("--lk-hero-expanded-height");
      hero.style.removeProperty("--lk-hero-compact-height");
    };
  }, [active, scrollBodyRef, heroRef]);

  return { heroAnchorRef, heroCompact };
}
