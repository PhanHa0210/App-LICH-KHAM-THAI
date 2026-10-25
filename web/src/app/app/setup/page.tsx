import SetupForm from "@/components/SetupForm";
import { PREGNANCY_SELECT } from "@/lib/milestones/load";
import type { PregnancyRow } from "@/lib/pregnancy";
import { readPhone } from "@/lib/session";
import { createAdminClient, MISSING_SERVICE_ROLE } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function SetupPage() {
  const phone = readPhone();
  if (!phone) redirect("/login");

  const supabase = createAdminClient();
  if (!supabase) {
    return (
      <div id="lckt" className="lk-page-setup">
        <div className="lk-wrap">
          <div className="lk-warn">
            <div className="lk-warn-t">Chưa cấu hình máy chủ</div>
            <div className="lk-warn-b">{MISSING_SERVICE_ROLE}</div>
          </div>
        </div>
      </div>
    );
  }

  const { data: pregnancy } = await supabase
    .from("pregnancies")
    .select(PREGNANCY_SELECT)
    .eq("phone", phone)
    .maybeSingle();

  return (
    <SetupForm phone={phone} initialPregnancy={(pregnancy as PregnancyRow | null) ?? null} />
  );
}
