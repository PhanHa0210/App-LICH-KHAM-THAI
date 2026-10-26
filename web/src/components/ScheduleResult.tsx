"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { PregnancyRow } from "@/lib/pregnancy";
import { twinFromDb } from "@/lib/pregnancy";
import type { ScheduleFromDb } from "@/lib/milestones/types";
import { useScheduleScroll } from "@/hooks/useScheduleScroll";
import { useLoadingOverlay } from "@/hooks/useLoadingOverlay";
import ScheduleHeader from "@/components/schedule/ScheduleHeader";
import ScheduleHero from "@/components/schedule/ScheduleHero";
import ScheduleNav, { type ScheduleTab } from "@/components/schedule/ScheduleNav";
import MilestoneList from "@/components/schedule/MilestoneList";
import Button from "@/components/ui/Button";
import ClinicBrand from "@/components/ClinicBrand";

export default function ScheduleResult({
  pregnancy,
  schedule,
  loadError,
}: {
  pregnancy: PregnancyRow;
  schedule: ScheduleFromDb;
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
  const { scrollBodyRef, heroRef, todayRef, showBack, scrollTop, jumpToday } =
    useScheduleScroll(onSchedule);

  const goEdit = useCallback(() => startEdit(() => router.push("/app/setup")), [router]);
  const onNav = useCallback(
    (next: ScheduleTab) => {
      if (next === "soon" && tab === "soon") scrollTop("smooth");
      else setTab(next);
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
            <ScheduleHeader summary={summary} phone={pregnancy.phone} onEdit={goEdit} editing={editing} />
          ) : (
            <>
              <div ref={heroRef}>
                <ScheduleHero summary={summary} />
              </div>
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
                <MilestoneList rows={list} isDa={isDa} todayRef={todayRef} />
              )}
              <Sources />
            </>
          )}
        </div>
      </div>
      {onSchedule && showBack && (
        <Button className="lk-back-today" onClick={jumpToday}>
          ↑ Lịch hôm nay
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

function Sources() {
  return (
    <details className="lk-ref">
      <summary className="lk-ref-t">📚 Tài liệu tham khảo và miễn trừ trách nhiệm</summary>
      <ol>
        <li>
          ISUOG Practice Guidelines: role of ultrasound in twin pregnancy. <em>Ultrasound Obstet Gynecol.</em> 2016;47(2):247–263.
        </li>
        <li>RCOG Green-top Guideline No. 51: Management of Monochorionic Twin Pregnancy. 2016.</li>
        <li>
          ACOG Practice Bulletin No. 169: Multifetal Gestations. <em>Obstet Gynecol.</em> 2016.
        </li>
        <li>NICE Guideline NG137: Twin and triplet pregnancy. 2019.</li>
        <li>Bộ Y tế Việt Nam. Hướng dẫn quốc gia về các dịch vụ chăm sóc sức khỏe sinh sản. 2021.</li>
      </ol>
      <div className="lk-disc">
        ⚠️ <strong>Tuyên bố miễn trách nhiệm:</strong> Công cụ này chỉ mang tính tham khảo cho thai kỳ{" "}
        <strong>không biến chứng</strong>. Mọi quyết định lâm sàng phải được thực hiện bởi bác sĩ chuyên khoa.
      </div>
    </details>
  );
}
