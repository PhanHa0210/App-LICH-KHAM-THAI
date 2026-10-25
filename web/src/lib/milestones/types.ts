import type { BuildScheduleResult, BuiltRow } from "@/lib/schedule/types";

/** Dữ liệu BuiltRow lưu JSONB (không có Date object). */
export type StoredMilestonePayload = Omit<BuiltRow, "dt"> & {
  dt_iso: string;
};

export interface AppointmentMilestoneRow {
  id: string;
  pregnancy_id: string;
  week: number;
  milestone_key: string;
  appointment_date: string;
  title: string;
  sort_order: number;
  is_extra: boolean;
  payload: StoredMilestonePayload;
}

export type ScheduleSummary = BuildScheduleResult["summary"];

export interface ScheduleFromDb {
  rows: BuiltRow[];
  summary: ScheduleSummary;
  scrollToIndex: number;
}
