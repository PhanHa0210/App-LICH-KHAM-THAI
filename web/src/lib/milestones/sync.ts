import type { SupabaseClient } from "@supabase/supabase-js";
import { buildSchedule } from "@/lib/schedule/build";
import type { BuildScheduleResult, ParityKey } from "@/lib/schedule/types";
import type { PregnancyType } from "@/lib/pregnancy";
import { twinFromDb } from "@/lib/pregnancy";
import { milestoneKeyFromRow, serializeBuiltRow, toYmd } from "./serialize";
import { deserializeBuiltRow } from "./serialize";
import type { AppointmentMilestoneRow, ScheduleFromDb, ScheduleSummary } from "./types";

export async function syncMilestonesForPregnancy(
  supabase: SupabaseClient,
  pregnancyId: string,
  built: BuildScheduleResult,
): Promise<string | null> {
  const { error: delErr } = await supabase
    .from("appointment_milestones")
    .delete()
    .eq("pregnancy_id", pregnancyId);
  if (delErr) return delErr.message;

  if (built.rows.length > 0) {
    const inserts = built.rows.map((row, sort_order) => ({
      pregnancy_id: pregnancyId,
      week: row.w,
      milestone_key: milestoneKeyFromRow(row),
      appointment_date: toYmd(row.dt),
      title: row.nm,
      sort_order,
      is_extra: !!row.xtra,
      payload: serializeBuiltRow(row),
    }));
    const { error: insErr } = await supabase
      .from("appointment_milestones")
      .insert(inserts);
    if (insErr) return insErr.message;
  }

  const { error: updErr } = await supabase
    .from("pregnancies")
    .update({
      summary_snapshot: built.summary,
      scroll_to_index: built.scrollToIndex,
    })
    .eq("id", pregnancyId);
  if (updErr) return updErr.message;

  return null;
}

/** Tái tạo mốc từ EDD/parity/loại thai khi DB trống. */
export async function regenerateMilestones(
  supabase: SupabaseClient,
  pregnancy: {
    id: string;
    edd: string;
    parity: ParityKey;
    pregnancy_type: PregnancyType;
  },
): Promise<string | null> {
  const twin = twinFromDb(pregnancy.pregnancy_type);
  const built = buildSchedule(pregnancy.edd, pregnancy.parity, twin);
  return syncMilestonesForPregnancy(supabase, pregnancy.id, built);
}

export function scheduleFromDbRows(
  milestones: AppointmentMilestoneRow[],
  summary: ScheduleSummary | null,
  scrollToIndex: number,
): ScheduleFromDb {
  const rows = milestones
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((m) => deserializeBuiltRow(m.payload));

  const fallbackSummary: ScheduleSummary = summary ?? {
    gaStr: "—",
    nR: 0,
    nU: 0,
    nVx: 0,
    fdEdd: "—",
    fdTd: "—",
    twinLabel: "—",
    parityLabel: "—",
  };

  return { rows, summary: fallbackSummary, scrollToIndex };
}
