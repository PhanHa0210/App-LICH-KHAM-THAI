"use client";

import type { RefObject } from "react";
import type { BuildScheduleResult } from "@/lib/schedule/types";
import { useStickyHero } from "@/hooks/useStickyHero";
import ScheduleHero from "./ScheduleHero";

export default function StickyScheduleHero({
  summary, daysUntilDue, scrollBodyRef, heroRef,
}: {
  summary: BuildScheduleResult["summary"];
  daysUntilDue: number;
  scrollBodyRef: RefObject<HTMLDivElement>;
  heroRef: RefObject<HTMLDivElement>;
}) {
  const { heroAnchorRef, heroCompact } = useStickyHero(true, scrollBodyRef, heroRef);

  return (
    <>
      <div className="lk-hero-anchor" ref={heroAnchorRef} aria-hidden="true" />
      <div className="lk-hero-sticky" ref={heroRef}>
        <ScheduleHero summary={summary} daysUntilDue={daysUntilDue} compact={heroCompact} />
      </div>
    </>
  );
}
