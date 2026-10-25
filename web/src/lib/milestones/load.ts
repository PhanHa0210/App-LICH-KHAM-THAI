import type { SupabaseClient } from "@supabase/supabase-js";
import type { PregnancyRow } from "@/lib/pregnancy";
import { twinFromDb } from "@/lib/pregnancy";
import type { ParityKey } from "@/lib/schedule/types";
import { buildSchedule } from "@/lib/schedule/build";
import { milestoneKeyFromRow } from "./serialize";
import { regenerateMilestones, scheduleFromDbRows } from "./sync";
import type { AppointmentMilestoneRow, ScheduleFromDb, ScheduleSummary } from "./types";

export const PREGNANCY_SELECT =
  "id,phone,edd,pregnancy_type,parity,summary_snapshot,scroll_to_index,created_at";

const MILESTONE_SELECT =
  "id,pregnancy_id,week,milestone_key,appointment_date,title,sort_order,is_extra,payload";

export async function loadScheduleForPregnancy(
  supabase: SupabaseClient,
  pregnancy: PregnancyRow,
): Promise<{ schedule: ScheduleFromDb; error?: string }> {
  let { data: milestones, error } = await supabase
    .from("appointment_milestones")
    .select(MILESTONE_SELECT)
    .eq("pregnancy_id", pregnancy.id)
    .order("sort_order", { ascending: true });

  if (error) return { schedule: emptySchedule(pregnancy), error: error.message };

  const expected = templateKeys(pregnancy);
  const stored = (milestones ?? []).map((m) => m.milestone_key);
  const stale =
    stored.length !== expected.length || stored.some((key, i) => key !== expected[i]);

  if (!milestones?.length || stale) {
    const parity = (pregnancy.parity ?? "so") as ParityKey;
    const regErr = await regenerateMilestones(supabase, {
      id: pregnancy.id,
      edd: pregnancy.edd,
      parity,
      pregnancy_type: pregnancy.pregnancy_type,
    });
    if (regErr) return { schedule: emptySchedule(pregnancy), error: regErr };

    const refetch = await supabase
      .from("appointment_milestones")
      .select(MILESTONE_SELECT)
      .eq("pregnancy_id", pregnancy.id)
      .order("sort_order", { ascending: true });
    milestones = refetch.data;
    if (refetch.error) return { schedule: emptySchedule(pregnancy), error: refetch.error.message };

    const { data: updatedPreg } = await supabase
      .from("pregnancies")
      .select("summary_snapshot,scroll_to_index")
      .eq("id", pregnancy.id)
      .single();
    if (updatedPreg) {
      pregnancy.summary_snapshot = updatedPreg.summary_snapshot;
      pregnancy.scroll_to_index = updatedPreg.scroll_to_index ?? 0;
    }
  }

  const summary = (pregnancy.summary_snapshot as ScheduleSummary | null) ?? null;
  const schedule = scheduleFromDbRows(
    (milestones ?? []) as AppointmentMilestoneRow[],
    summary,
    pregnancy.scroll_to_index ?? 0,
  );
  return { schedule };
}

function templateKeys(pregnancy: PregnancyRow): string[] {
  const parity = (pregnancy.parity ?? "so") as ParityKey;
  const built = buildSchedule(pregnancy.edd, parity, twinFromDb(pregnancy.pregnancy_type));
  return built.rows.map(milestoneKeyFromRow);
}

function emptySchedule(pregnancy: PregnancyRow): ScheduleFromDb {
  return scheduleFromDbRows([], null, pregnancy.scroll_to_index ?? 0);
}
