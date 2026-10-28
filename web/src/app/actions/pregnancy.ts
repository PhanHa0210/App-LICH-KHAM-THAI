"use server";

import { revalidatePath } from "next/cache";
import { syncMilestonesForPregnancy } from "@/lib/milestones/sync";
import { twinToDb } from "@/lib/pregnancy";
import { buildSchedule } from "@/lib/schedule/build";
import { isValidEdd } from "@/lib/schedule/eddInput";
import type { ParityKey, TwinKey } from "@/lib/schedule/types";
import { readPhone } from "@/lib/session";
import { createAdminClient, MISSING_SERVICE_ROLE } from "@/lib/supabase/server";

export type SavePregnancyResult = { ok: true } | { ok: false; error: string };

export async function savePregnancyAction(
  edd: string,
  parity: ParityKey,
  twin: TwinKey,
): Promise<SavePregnancyResult> {
  const phone = readPhone();
  if (!phone) return { ok: false, error: "Chưa nhập số điện thoại." };

  if (!isValidEdd(edd)) return { ok: false, error: "Ngày dự sinh không hợp lệ. Mẹ vui lòng kiểm tra lại." };

  const supabase = createAdminClient();
  if (!supabase) return { ok: false, error: MISSING_SERVICE_ROLE };

  const { data: preg, error } = await supabase
    .from("pregnancies")
    .upsert(
      {
        phone,
        edd,
        pregnancy_type: twinToDb(twin),
        parity,
      },
      { onConflict: "phone" },
    )
    .select("id,edd,parity,pregnancy_type")
    .single();

  if (error || !preg) {
    return { ok: false, error: error?.message ?? "Không lưu được thai kỳ." };
  }

  const built = buildSchedule(edd, parity, twin);
  const syncErr = await syncMilestonesForPregnancy(supabase, preg.id, built);
  if (syncErr) return { ok: false, error: syncErr };

  revalidatePath("/app");
  revalidatePath("/app/setup");
  return { ok: true };
}
