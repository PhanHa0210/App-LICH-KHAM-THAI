import type { BuiltRow } from "./types";

/** Ưu tiên mốc đang diễn ra; nếu không có thì mở mốc chưa qua gần nhất. */
export function defaultMilestoneIndex(rows: BuiltRow[]): number {
  let closest = -1;
  for (let index = 0; index < rows.length; index++) {
    const row = rows[index];
    if (row.isPast) continue;
    if (row.cls.split(/\s+/).includes("now")) return index;
    if (closest < 0 || row.dt.getTime() < rows[closest].dt.getTime()) closest = index;
  }
  return closest;
}
