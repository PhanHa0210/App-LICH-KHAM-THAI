import ScheduleResult from "@/components/ScheduleResult";
import { PREGNANCY_SELECT, loadScheduleForPregnancy } from "@/lib/milestones/load";
import type { PregnancyRow } from "@/lib/pregnancy";
import { readPhone } from "@/lib/session";
import { createAdminClient, MISSING_SERVICE_ROLE } from "@/lib/supabase/server";
import { dif, pd, vnTodayYmd } from "@/lib/schedule/date";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AppPage() {
  const phone = readPhone();
  if (!phone) redirect("/login");

  const supabase = createAdminClient();
  if (!supabase) return <DataNotice title="Chưa cấu hình máy chủ" body={MISSING_SERVICE_ROLE} />;

  const { data: pregnancy, error } = await supabase
    .from("pregnancies")
    .select(PREGNANCY_SELECT)
    .eq("phone", phone)
    .maybeSingle();

  if (error) return <DataNotice title="Không đọc được dữ liệu" body={error.message} />;
  if (!pregnancy) redirect("/app/setup");

  const row = {
    ...pregnancy,
    parity: pregnancy.parity ?? "so",
  } as PregnancyRow;

  const { schedule, error: loadError } = await loadScheduleForPregnancy(supabase, row);

  const daysUntilDue = dif(pd(row.edd), pd(vnTodayYmd()));

  return <ScheduleResult pregnancy={row} schedule={schedule} daysUntilDue={daysUntilDue} loadError={loadError} />;
}

function DataNotice({ title, body }: { title: string; body: string }) {
  return (
    <div id="lckt" className="lk-page-setup">
      <div className="lk-wrap">
        <div className="lk-warn">
          <div className="lk-warn-t">{title}</div>
          <div className="lk-warn-b">{body}</div>
        </div>
      </div>
    </div>
  );
}
