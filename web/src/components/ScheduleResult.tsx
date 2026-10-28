"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PregnancyRow } from "@/lib/pregnancy";
import { twinFromDb } from "@/lib/pregnancy";
import type { ScheduleFromDb } from "@/lib/milestones/types";
import { useScheduleScroll } from "@/hooks/useScheduleScroll";
import { useLoadingOverlay } from "@/hooks/useLoadingOverlay";
import ScheduleHeader from "@/components/schedule/ScheduleHeader";
import StickyScheduleHero from "@/components/schedule/StickyScheduleHero";
import ScheduleNav, { type ScheduleTab } from "@/components/schedule/ScheduleNav";
import MilestoneList from "@/components/schedule/MilestoneList";
import Button from "@/components/ui/Button";
import ClinicBrand from "@/components/ClinicBrand";
import ScheduleSources from "@/components/ScheduleSources";

export default function ScheduleResult({
  pregnancy,
  schedule,
  daysUntilDue,
  loadError,
}: {
  pregnancy: PregnancyRow;
  schedule: ScheduleFromDb;
  daysUntilDue: number;
  loadError?: string;
}) {
  const router = useRouter();
  const { rows, summary } = schedule;
  const [tab, setTab] = useState<ScheduleTab>("soon");
  const [editing, startEdit] = useTransition();
  useLoadingOverlay(editing, "Đang mở thông tin thai kỳ");
  const isDa = pregnancy.parity === "da";
  const showMcmaWarn = twinFromDb(pregnancy.pregnancy_type) === "mcma";
  const list = rows.filter((row) => !row.isPast);
  const onSchedule = tab === "soon";
  const { scrollBodyRef, heroRef, firstMilestoneRef, showBack, scrollTop, jumpFirstMilestone } =
    useScheduleScroll(onSchedule);

  const goEdit = useCallback(() => startEdit(() => router.push("/app/setup")), [router]);
  const onNav = useCallback(
    (next: ScheduleTab) => {
      if (next === "soon" && tab === "soon") scrollTop("smooth");
      else {
        scrollTop("auto");
        setTab(next);
      }
    },
    [scrollTop, tab],
  );

  return (
    <div id="lckt" className="lk-has-nav">
      <div className="lk-scroll-body" ref={scrollBodyRef}>
        <div className="lk-wrap">
          <ClinicBrand />
          {loadError && (
            <div className="lk-warn">
              <div className="lk-warn-t">Không tải được lịch từ máy chủ</div>
              <div className="lk-warn-b">{loadError}</div>
            </div>
          )}

          {tab === "info" ? (
            <ScheduleHeader summary={summary} onEdit={goEdit} editing={editing} />
          ) : (
            <>
              <div className="lk-greet">
                <div className="lk-kicker">Mỗi ngày, cùng mẹ</div>
                <h1>Chào mẹ bầu ♡</h1>
              </div>
              <StickyScheduleHero summary={summary} daysUntilDue={daysUntilDue} scrollBodyRef={scrollBodyRef} heroRef={heroRef} />
              {showMcmaWarn && <McmaWarn />}
              {list.length === 0 ? (
                <div className="lk-emp">
                  <h3>Đã qua tất cả các mốc trong lịch này</h3>
                  <p>Chỉnh ngày dự sinh nếu lịch chưa đúng.</p>
                  <Button onClick={goEdit} loading={editing} loadingLabel="Đang mở thông tin…" className="lk-empty-edit">
                    Chỉnh sửa thông tin
                  </Button>
                </div>
              ) : (
                <MilestoneList rows={list} isDa={isDa} firstMilestoneRef={firstMilestoneRef} />
              )}
            </>
          )}
          <ScheduleSources />
        </div>
      </div>
      {onSchedule && <div className="lk-hero-dock" ref={heroRef} />}
      {onSchedule && showBack && (
        <Button className="lk-back-schedule" onClick={jumpFirstMilestone}>
          ↑ Lịch sắp tới
        </Button>
      )}
      <ScheduleNav tab={tab} onChange={onNav} />
    </div>
  );
}

function McmaWarn() {
  return (
    <div className="lk-warn">
      <div className="lk-warn-t">
        ⚠️ Song thai chung một bánh nhau và chung một buồng ối – Nguy cơ cao, cần theo dõi đặc biệt
      </div>
      <div className="lk-warn-b">
        Song thai MCMA là dạng rất hiếm (~1%) nhưng nguy cơ cao nhất do không có màng ngăn. Lịch dưới đây chỉ mang tính{" "}
        <strong>tham khảo</strong>. <strong>Bắt buộc</strong> theo dõi tại cơ sở chuyên sâu, thường nhập viện từ tuần 26–28 và sinh khoảng 32–34 tuần.{" "}
        <strong>Vui lòng tuân theo hướng dẫn của bác sĩ trực tiếp.</strong>
      </div>
    </div>
  );
}
