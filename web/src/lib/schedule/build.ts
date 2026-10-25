import scheduleJson from "../schedule-data.json";
import { pd, vnTodayYmd, fd, ad, dif, mdt } from "./date";
import type {
  BuildScheduleResult,
  BuiltRow,
  CalendarEvent,
  Milestone,
  ParityKey,
  TwinKey,
} from "./types";

const B = scheduleJson.B as Milestone[];
const X = scheduleJson.X as unknown as Milestone[];

export function buildSchedule(
  eddStr: string,
  par: ParityKey,
  twin: TwinKey,
): BuildScheduleResult {
  const edd = pd(eddStr);
  const td = pd(vnTodayYmd());
  const da = par === "da";
  const isTwin = twin !== "don";
  const isDC = twin === "dcda";
  const isMC = twin === "mcda" || twin === "mcma";
  const isMM = twin === "mcma";

  let sched = B.filter((m) => !m.sf || m.sf.indexOf(twin) >= 0);
  if (isMC) {
    sched = sched.concat(X).sort((a, b) => a.w - b.w);
  }

  const visSched = sched.filter((m) => dif(milestoneStart(edd, m), td) >= 0);

  let nU = 0;
  let nVx = 0;
  visSched.forEach((m) => {
    if (
      (m.us?.length ?? 0) > 0 ||
      (isTwin && m.us_tw && m.us_tw.length) ||
      (isDC && m.us_dc && m.us_dc.length) ||
      (isMC && m.us_mc && m.us_mc.length)
    ) {
      nU++;
    }
    nVx += m.vx?.length ?? 0;
  });

  const allSched = sched;

  const daysGA = 280 - dif(edd, td);
  const gaW = Math.floor(daysGA / 7);
  const gaD = daysGA % 7;
  const gaStr =
    daysGA <= 0 ? "Đã qua ngày dự sinh" : `${gaW} tuần ${gaD} ngày`;
  const nR = visSched.length;

  const twinLabel =
    twin === "don"
      ? "🤰 Thai đơn"
      : twin === "dcda"
        ? "👥 DCDA"
        : twin === "mcda"
          ? "👥 MCDA"
          : "⚠️ MCMA";
  const parityLabel = da ? "🤱 Con dạ" : "👶 Con so";

  const cal: CalendarEvent[] = [];
  const rows: BuiltRow[] = [];
  let scrollToIndex = 0;
  let foundCurrent = false;

  allSched.forEach((m, idx) => {
    const dtStart = milestoneStart(edd, m);
    const dtEnd = ad(dtStart, 6);
    const dToStart = dif(dtStart, td);
    const dToEnd = dif(dtEnd, td);
    const dt = dtStart;
    const isPast = dToEnd < 0;
    const isNow = dToStart <= 0 && !isPast;
    const daysPastWeekEnd = Math.abs(dToEnd);

    let cls = m.imp ? "imp" : "";
    if (m.xtra) cls += `${cls ? " " : ""}xtra ${isMM ? "mcma" : "mcda"}`;
    let st = "";
    if (isPast) {
      cls += `${cls ? " " : ""}past`;
      st = `<span class="ms-st past">Đã qua ${daysPastWeekEnd} ngày</span>`;
    } else if (isNow) {
      cls += " now";
      const dayInWeek = Math.abs(dToStart);
      st = `<span class="ms-st now">● Đang tuần ${m.w} · ngày ${dayInWeek + 1}/7</span>`;
      if (!foundCurrent) { scrollToIndex = idx; foundCurrent = true; }
    } else if (dToStart <= 14) {
      cls += " soon";
      st = `<span class="ms-st soon">Còn ${dToStart} ngày</span>`;
      if (!foundCurrent) { scrollToIndex = idx; foundCurrent = true; }
    } else {
      cls += " upcoming";
      st = `<span class="ms-st upcoming">Sẽ tới · ${dToStart} ngày nữa</span>`;
      if (!foundCurrent) { scrollToIndex = idx; foundCurrent = true; }
    }

    let us = [...(m.us || [])];
    if (isTwin && m.us_tw) us = us.concat(m.us_tw);
    if (isDC && m.us_dc) us = us.concat(m.us_dc);
    if (isMC && m.us_mc) us = us.concat(m.us_mc);
    if (isMM && m.us_mm) us = us.concat(m.us_mm);

    const bl = da ? m.bl_d : m.bl_s;
    let ex = [...(m.ex || [])];
    if (da && m.ex_d) ex = ex.concat(m.ex_d);

    const nts: string[] = [];
    if (m.nt) nts.push(m.nt);
    if (da && m.nt_d) nts.push(m.nt_d);
    if (isDC && m.nt_dc) nts.push(m.nt_dc);
    if (twin === "mcda" && m.nt_mc) nts.push(m.nt_mc);
    if (isMM) {
      if (m.nt_mc) nts.push(m.nt_mc);
      if (m.nt_mm) nts.push(m.nt_mm);
    }
    const noteStr = nts.join(" ");

    const tgs = [...m.tg];
    if (isTwin) {
      tgs.push(
        twin === "dcda"
          ? { l: "DCDA", c: "b" }
          : twin === "mcda"
            ? { l: "MCDA", c: "v" }
            : { l: "MCMA", c: "r" },
      );
    }
    if (da) tgs.push({ l: "Con dạ", c: "a" });
    let tgH = tgs
      .map((g) => `<span class="ms-tag${g.c ? ` ${g.c}` : ""}">${g.l}</span>`)
      .join("");
    if (m.vx?.length) tgH += '<span class="ms-tag g">💉 Vaccine</span>';

    const desc = [m.nt, m.nt_dc || m.nt_mc, us?.join("\n"), bl?.join("\n"), m.vx?.join("\n")]
      .filter(Boolean)
      .join("\n\n");
    const ci = cal.length;
    cal.push({
      ti: `🩺 Khám thai tuần ${m.w}: ${m.nm}`,
      dt,
      rng: m.rng,
      us,
      bl,
      ex,
      vx: m.vx || [],
      note: noteStr,
      dc: desc,
    });

    rows.push({
      ...m,
      dt,
      d: dToStart,
      isPast,
      cls,
      st,
      us,
      bl,
      ex,
      noteStr,
      tgHtml: tgH,
      calIndex: ci,
    });
  });

  return {
    visSched,
    rows,
    cal,
    scrollToIndex,
    summary: {
      gaStr,
      nR,
      nU,
      nVx,
      fdEdd: fd(edd),
      fdTd: fd(td),
      twinLabel,
      parityLabel,
    },
  };
}

function milestoneStart(edd: Date, m: Milestone): Date {
  return ad(mdt(edd, m.w), m.off ?? 0);
}
