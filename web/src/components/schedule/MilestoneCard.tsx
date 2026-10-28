"use client";

import { memo, useId, useState, type RefObject } from "react";
import { fd, weekdayVi } from "@/lib/schedule/date";
import type { BuiltRow } from "@/lib/schedule/types";
import IconButton from "@/components/ui/IconButton";
import MilestoneInfoBox from "./MilestoneInfoBox";

interface MilestoneCardProps {
  row: BuiltRow;
  isDa: boolean;
  defaultOpen: boolean;
  milestoneRef?: RefObject<HTMLDivElement>;
}

const MilestoneCard = memo(function MilestoneCard({ row: m, isDa, defaultOpen, milestoneRef }: MilestoneCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const triggerId = `milestone-trigger-${id}`;
  const panelId = `milestone-panel-${id}`;
  const quiet = !m.us.length && !m.bl.length && !m.ex.length && !m.vx.length;

  return (
    <div ref={milestoneRef} className={`lk-ms lk-ms-accordion ${m.cls}${quiet ? " quiet" : ""}${open ? " is-open" : ""}`}>
      <IconButton variant="accordion" id={triggerId} aria-expanded={open} aria-controls={panelId}
        aria-label={`${open ? "Thu gọn" : "Xem chi tiết"}: Tuần ${m.w}, ${m.nm}, ngày ${fd(m.dt)}`}
        onClick={() => setOpen((value) => !value)}>
        <span className="ms-hd">
          <span className="ms-wk">Tuần {m.w} <span className="ms-rng">({m.rng})</span></span>
          <span className="ms-dt"><span className="ms-dow">{weekdayVi(m.dt)}</span>{fd(m.dt)}</span>
        </span>
        <span className="ms-status" dangerouslySetInnerHTML={{ __html: m.st }} />
        <span className="ms-accordion-heading">
          <span className="ms-accordion-copy">
            <span className="ms-nm">{m.imp && !m.isPast ? "★ " : ""}{m.nm}</span>
            {!open && <span className="ms-accordion-action">Xem chi tiết</span>}
          </span>
          <span className="ms-accordion-chevron" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
          </span>
        </span>
      </IconButton>
      <div className="ms-accordion-body" id={panelId} role="region" aria-labelledby={triggerId} hidden={!open}>
        <div className="ms-gr">
          <MilestoneInfoBox icon="🔊" title="Siêu âm" items={m.us} />
          <MilestoneInfoBox icon="🩸" title="Xét nghiệm" items={m.bl} da={isDa} />
          <MilestoneInfoBox icon="🏥" title="Thăm khám" items={m.ex} />
          <MilestoneInfoBox icon="💉" title="Vaccine" items={m.vx} />
        </div>
        {m.noteStr && <div className={`ms-nt${m.imp && !m.isPast ? " imp" : ""}`}>{m.noteStr}</div>}
      </div>
    </div>
  );
});

export default MilestoneCard;
