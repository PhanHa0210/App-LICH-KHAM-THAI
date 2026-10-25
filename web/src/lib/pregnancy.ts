import type { ParityKey, TwinKey } from "./schedule/types";

export type PregnancyType = "single" | "DCDA" | "MCDA" | "MCMA";

export interface PregnancyRow {
  id: string;
  phone: string;
  edd: string;
  pregnancy_type: PregnancyType;
  parity: ParityKey;
  summary_snapshot?: Record<string, unknown> | null;
  scroll_to_index?: number;
  created_at?: string;
}

export const PARITY_KEY = "lk-parity";

export function twinFromDb(t: PregnancyType): TwinKey {
  if (t === "single") return "don";
  if (t === "DCDA") return "dcda";
  if (t === "MCDA") return "mcda";
  return "mcma";
}

export function twinToDb(t: TwinKey): PregnancyType {
  if (t === "don") return "single";
  if (t === "dcda") return "DCDA";
  if (t === "mcda") return "MCDA";
  return "MCMA";
}
