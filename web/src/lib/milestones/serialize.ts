import type { BuiltRow } from "@/lib/schedule/types";
import type { StoredMilestonePayload } from "./types";

export function toYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function serializeBuiltRow(row: BuiltRow): StoredMilestonePayload {
  const { dt, ...rest } = row;
  return { ...rest, dt_iso: dt.toISOString() };
}

export function deserializeBuiltRow(payload: StoredMilestonePayload): BuiltRow {
  return { ...payload, dt: new Date(payload.dt_iso) };
}

export function milestoneKeyFromRow(row: BuiltRow): string {
  return `${row.w}-${row.nm}-${row.xtra ? "x" : "b"}`;
}
