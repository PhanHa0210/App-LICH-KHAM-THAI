import type { SupabaseClient } from "@supabase/supabase-js";
import type { PregnancyRow } from "@/lib/pregnancy";
import { twinFromDb } from "@/lib/pregnancy";
import { buildSchedule } from "@/lib/schedule/build";
import type { BuildScheduleResult, ParityKey } from "@/lib/schedule/types";
import { milestoneKeyFromRow } from "./serialize";
import { regenerateMilestones } from "./sync";
import type { ScheduleFromDb } from "./types";

export const PREGNANCY_SELECT =
  "id,phone,edd,pregnancy_type,parity,summary_snapshot,scroll_to_index,created_at";

/** Luôn tính lại theo hôm nay (Asia/Ho_Chi_Minh), không dùng snapshot đã lưu. */
export async function loadScheduleForPregnancy(
  supabase: SupabaseClient,
  pregnancy: PregnancyRow,
): Promise<{ schedule: ScheduleFromDb; error?: string }> {
  const built = buildForPregnancy(pregnancy);
  const schedule = scheduleFromBuilt(built);

  const { data: milestones, error } = await supabase
    .from("appointment_milestones")
    .select("milestone_key")
    .eq("pregnancy_id", pregnancy.id)
    .order("sort_order", { ascending: true });

  if (error) return { schedule, error: error.message };

  const expected = built.rows.map(milestoneKeyFromRow);
  const stored = (milestones ?? []).map((row) => row.milestone_key as string);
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
    if (regErr) return { schedule, error: regErr };
  }

  return { schedule };
}

function buildForPregnancy(pregnancy: PregnancyRow): BuildScheduleResult {
  const parity = (pregnancy.parity ?? "so") as ParityKey;
  return buildSchedule(pregnancy.edd, parity, twinFromDb(pregnancy.pregnancy_type));
}

function scheduleFromBuilt(built: BuildScheduleResult): ScheduleFromDb {
  return {
    rows: built.rows,
    summary: built.summary,
    scrollToIndex: built.scrollToIndex,
  };
}
