import type { BuildScheduleResult } from "@/lib/schedule/types";
import Image from "next/image";

type Summary = BuildScheduleResult["summary"];

function splitWeek(gaStr: string) {
  const match = gaStr.match(/^(\d+)\s+tuần(?:\s+(\d+)\s+ngày)?$/);
  return match ? { weeks: match[1], days: match[2] } : null;
}

function progressOf(gaStr: string): number {
  if (gaStr.startsWith("Đã qua")) return 100;
  const match = gaStr.match(/(\d+)\s*tuần(?:\s+(\d+)\s*ngày)?/);
  if (!match) return 0;
  const days = Number(match[1]) * 7 + Number(match[2] ?? 0);
  return Math.max(0, Math.min(100, Math.round((days / 280) * 100)));
}

export default function ScheduleHero({
  summary,
  daysUntilDue,
  compact = false,
}: {
  summary: Summary;
  daysUntilDue: number;
  compact?: boolean;
}) {
  const week = splitWeek(summary.gaStr);
  const progress = progressOf(summary.gaStr);
  const hasCountdown = Number.isFinite(daysUntilDue);
  const countdownLabel = daysUntilDue > 0 ? "Còn lại" : daysUntilDue === 0 ? "Ngày dự sinh" : "Qua ngày dự sinh";
  const age = (
    <h2 className={`lk-hero-age${week ? "" : " lk-hero-age-fallback"}`} aria-label={summary.gaStr}>
      {week ? (
        <><strong>{week.weeks}</strong><span>tuần</span>{week.days && <span className="lk-hero-age-days">{week.days} ngày</span>}</>
      ) : summary.gaStr}
    </h2>
  );
  const countdown = hasCountdown && (
    <p className="lk-hero-countdown">
      {daysUntilDue > 0 ? (
        <>Còn <strong>{daysUntilDue}</strong> ngày</>
      ) : daysUntilDue === 0 ? (
        <>Dự sinh hôm nay</>
      ) : (
        <>Đã qua <strong>{Math.abs(daysUntilDue)}</strong> ngày</>
      )}
    </p>
  );
  const progressBar = (
    <div className="lk-progress" aria-hidden>
      <i style={{ width: `${progress}%` }} />
    </div>
  );

  return (
    <section className={`lk-hero${compact ? " is-compact" : ""}`}>
      {compact ? (
        <div className="lk-hero-condensed">
          <div className="lk-hero-compact-row">
            {age}
            {countdown}
          </div>
          {progressBar}
        </div>
      ) : (
        <div className="lk-hero-expanded">
          <Image className="lk-hero-illustration" src="/mom/pregnancy-corner.png" alt="" width={320} height={320} sizes="(max-width: 480px) 180px, 230px" />
          <div className="lk-kicker">Hôm nay bé được</div>
          {age}
          <dl className="lk-hero-facts">
            <div>
              <dt><HeroFactIcon kind="calendar" />Ngày dự sinh</dt>
              <dd>{summary.fdEdd}</dd>
            </div>
            {hasCountdown && (
              <div>
                <dt><HeroFactIcon kind="clock" />{countdownLabel}</dt>
                <dd>{daysUntilDue === 0 ? "Hôm nay" : <><strong>{Math.abs(daysUntilDue)}</strong><span> ngày</span></>}</dd>
              </div>
            )}
          </dl>
          {progressBar}
          <div className="lk-progress-cap">
            <span>0 tuần</span>
            <span>40 tuần</span>
          </div>
        </div>
      )}
    </section>
  );
}

function HeroFactIcon({ kind }: { kind: "calendar" | "clock" }) {
  return (
    <span className="lk-hero-fact-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {kind === "calendar" ? (
          <><rect x="4" y="5" width="16" height="16" rx="3" /><path d="M8 3v4m8-4v4M4 11h16" /></>
        ) : (
          <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>
        )}
      </svg>
    </span>
  );
}
