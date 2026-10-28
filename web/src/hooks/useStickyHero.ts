"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const REVEAL_DELAY_MS = 200;
const REVEAL_OFFSET = 4;
const HIDE_OFFSET = 12;

/** Thẻ lớn cuộn tự nhiên; thanh gọn xuất hiện sau khi thẻ lớn đã rời màn hình. */
export function useStickyHero(
  active: boolean,
  scrollBodyRef: RefObject<HTMLDivElement>,
  heroRef: RefObject<HTMLDivElement>,
) {
  const heroSourceRef = useRef<HTMLDivElement>(null);
  const [heroDock, setHeroDock] = useState<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(false);
    const container = scrollBodyRef.current;
    const source = heroSourceRef.current;
    const dock = heroRef.current;
    setHeroDock(active ? dock : null);
    if (!active || !container || !source || !dock) return;

    let visible = false;
    let threshold = 0;
    let scrollFrame = 0;
    let resizeFrame = 0;
    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let disposed = false;
    const cancelReveal = () => {
      if (revealTimer !== null) clearTimeout(revealTimer);
      revealTimer = null;
    };
    const update = () => {
      if (container.scrollTop >= threshold + REVEAL_OFFSET) {
        if (visible || revealTimer !== null) return;
        revealTimer = setTimeout(() => {
          revealTimer = null;
          if (disposed || container.scrollTop < threshold + REVEAL_OFFSET) return;
          visible = true;
          setHeroVisible(true);
        }, REVEAL_DELAY_MS);
      } else {
        cancelReveal();
        if (visible && container.scrollTop < threshold - HIDE_OFFSET) {
          visible = false;
          setHeroVisible(false);
        }
      }
    };
    const onScroll = () => {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(() => { scrollFrame = 0; update(); });
      }
    };
    const measure = () => {
      resizeFrame = 0;
      threshold = container.scrollTop + source.getBoundingClientRect().bottom - container.getBoundingClientRect().top;
      update();
    };
    const onResize = () => {
      if (!resizeFrame) resizeFrame = window.requestAnimationFrame(measure);
    };

    measure();
    const observer = new ResizeObserver(onResize);
    observer.observe(source);
    container.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => { if (!disposed) onResize(); });
    return () => {
      disposed = true;
      cancelReveal();
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [active, scrollBodyRef, heroRef]);

  return { heroSourceRef, heroDock, heroVisible };
}
