import type { RefObject } from "react";
import { defaultMilestoneIndex } from "@/lib/schedule/accordion";
import type { BuiltRow } from "@/lib/schedule/types";
import MilestoneCard from "./MilestoneCard";

function getTri(w: number): 1 | 2 | 3 {
  if (w <= 13) return 1;
  if (w <= 27) return 2;
  return 3;
}

const TRI = [
  { e: "", l: "", s: "" },
  { e: "🌱", l: "Tam Cá Nguyệt 1", s: "Tuần 1–13" },
  { e: "🌷", l: "Tam Cá Nguyệt 2", s: "Tuần 14–27" },
  { e: "🌸", l: "Tam Cá Nguyệt 3", s: "Tuần 28–40" },
] as const;

export default function MilestoneList({
  rows,
  isDa,
  firstMilestoneRef,
}: {
  rows: BuiltRow[];
  isDa: boolean;
  firstMilestoneRef: RefObject<HTMLDivElement>;
}) {
  let curT = 0;
  const defaultOpenIndex = defaultMilestoneIndex(rows);
  return (
    <div id="lkRes">
      {rows.map((m, idx) => {
        const t3 = getTri(m.w);
        const showSec = t3 !== curT;
        if (showSec) curT = t3;
        return (
          <div key={`${m.w}-${m.nm}-${m.xtra ? "x" : "b"}`}>
            {showSec && (
              <div className={`lk-sec${m.isPast ? " past" : ""}`}>
                {TRI[t3].e} {TRI[t3].l} <span>({TRI[t3].s})</span>
              </div>
            )}
            <MilestoneCard row={m} isDa={isDa} defaultOpen={idx === defaultOpenIndex} milestoneRef={idx === 0 ? firstMilestoneRef : undefined} />
          </div>
        );
      })}
    </div>
  );
}
