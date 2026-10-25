import type { BuildScheduleResult } from "@/lib/schedule/types";

type Summary = BuildScheduleResult["summary"];

function splitWeek(gaStr: string): { num: string; rest: string } {
  const match = gaStr.match(/^(\d+)\s+(.+)$/);
  if (!match) return { num: "—", rest: gaStr };
  return { num: match[1], rest: match[2] };
}

function progressOf(gaStr: string): number {
  if (gaStr.startsWith("Đã qua")) return 100;
  const match = gaStr.match(/(\d+)\s*tuần(?:\s+(\d+)\s*ngày)?/);
  if (!match) return 0;
  const days = Number(match[1]) * 7 + Number(match[2] ?? 0);
  return Math.max(0, Math.min(100, Math.round((days / 280) * 100)));
}

export default function ScheduleHero({ summary }: { summary: Summary }) {
  const week = splitWeek(summary.gaStr);
  const progress = progressOf(summary.gaStr);

  return (
    <>
      <div className="lk-greet">
        <div className="lk-kicker">Mỗi ngày, cùng mẹ</div>
        <h1>Chào mẹ bầu ♡</h1>
      </div>
      <section className="lk-hero">
        <div className="lk-kicker">Hôm nay bé được</div>
        <h2>
          {week.num}
          {week.rest ? <span> {week.rest}</span> : null}
        </h2>
        <p className="lk-hero-due">
          Dự sinh <b>{summary.fdEdd}</b>
        </p>
        <div className="lk-heart" aria-hidden>
          <svg viewBox="0 0 24 24">
            <path d="M12 20S2 14 2 7a5 5 0 0 1 10-1A5 5 0 0 1 22 7c0 7-10 13-10 13Z" />
          </svg>
          <span>
            Bé yêu
            <br />
            của mẹ
          </span>
        </div>
        <div className="lk-progress" aria-hidden>
          <i style={{ width: `${progress}%` }} />
        </div>
        <div className="lk-progress-cap">
          <span>Hành trình thai kỳ</span>
          <span>40 tuần</span>
        </div>
      </section>
    </>
  );
}
