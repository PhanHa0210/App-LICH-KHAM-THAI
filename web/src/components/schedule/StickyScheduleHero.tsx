"use client";

import type { RefObject } from "react";
import { createPortal } from "react-dom";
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
  const { heroSourceRef, heroDock, heroVisible } = useStickyHero(true, scrollBodyRef, heroRef);

  return (
    <>
      <div className="lk-hero-source" ref={heroSourceRef}>
        <ScheduleHero summary={summary} daysUntilDue={daysUntilDue} />
      </div>
      {heroDock && createPortal(
        <div className={`lk-hero-float${heroVisible ? " is-visible" : ""}`} aria-hidden={!heroVisible}>
          <ScheduleHero summary={summary} daysUntilDue={daysUntilDue} compact />
        </div>,
        heroDock,
      )}
    </>
  );
}
