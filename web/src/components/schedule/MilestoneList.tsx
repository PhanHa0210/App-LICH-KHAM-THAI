import type { RefObject } from "react";
import { fd, weekdayVi } from "@/lib/schedule/date";
import type { BuiltRow } from "@/lib/schedule/types";
import MilestoneInfoBox from "@/components/schedule/MilestoneInfoBox";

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
  todayRef,
}: {
  rows: BuiltRow[];
  isDa: boolean;
  todayRef: RefObject<HTMLDivElement>;
}) {
  let curT = 0;
  const todayIndex = rows.findLastIndex((m) => m.cls.split(/\s+/).includes("now"));
  return (
    <div id="lkRes">
      {rows.map((m, idx) => {
        const t3 = getTri(m.w);
        const showSec = t3 !== curT;
        if (showSec) curT = t3;
        const isToday = idx === todayIndex;
        const quiet = !m.us.length && !m.bl.length && !m.ex.length && !m.vx.length;
        return (
          <div key={`${m.w}-${m.nm}-${m.xtra ? "x" : "b"}`} ref={isToday ? todayRef : undefined}>
            {showSec && (
              <div className={`lk-sec${m.isPast ? " past" : ""}`}>
                {TRI[t3].e} {TRI[t3].l} <span>({TRI[t3].s})</span>
              </div>
            )}
            <div className={`lk-ms ${m.cls}${quiet ? " quiet" : ""}`}>
              <div className="ms-hd">
                <div className="ms-wk">
                  Tuần {m.w} <span className="ms-rng">({m.rng})</span>
                </div>
                <span className="ms-dt">
                  <span className="ms-dow">{weekdayVi(m.dt)}</span>
                  {fd(m.dt)}
                </span>
              </div>
              <div className="ms-status" dangerouslySetInnerHTML={{ __html: m.st }} />
              <div className="ms-nm">
                {m.imp && !m.isPast ? "★ " : ""}
                {m.nm}
              </div>
              <div className="ms-tg" dangerouslySetInnerHTML={{ __html: m.tgHtml }} />
              <div className="ms-gr">
                <MilestoneInfoBox icon="🔊" title="Siêu âm" items={m.us} />
                <MilestoneInfoBox icon="🩸" title="Xét nghiệm" items={m.bl} da={isDa} />
                <MilestoneInfoBox icon="🏥" title="Thăm khám" items={m.ex} />
                <MilestoneInfoBox icon="💉" title="Vaccine" items={m.vx} />
              </div>
              {m.noteStr ? (
                <div className={`ms-nt${m.imp && !m.isPast ? " imp" : ""}`}>{m.noteStr}</div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
