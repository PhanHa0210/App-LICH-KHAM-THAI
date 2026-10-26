"use client";

import type { PregnancyRow } from "@/lib/pregnancy";
import { useSetupForm } from "@/hooks/useSetupForm";
import { useLoadingOverlay } from "@/hooks/useLoadingOverlay";
import IconButton from "@/components/ui/IconButton";
import ParityStep from "@/components/setup/ParityStep";
import TwinStep from "@/components/setup/TwinStep";
import EddStep from "@/components/setup/EddStep";
import ClinicBrand from "@/components/ClinicBrand";

export default function SetupForm({
  phone,
  initialPregnancy,
}: {
  phone: string;
  initialPregnancy: PregnancyRow | null;
}) {
  const { par, setPar, twin, setTwin, edd, setEdd, phase, error, handleSave, changePhone, busy } = useSetupForm(initialPregnancy);
  const isEditing = !!initialPregnancy;
  const showMcmaWarn = twin === "mcma";
  useLoadingOverlay(busy, phase === "leaving" ? "Đang đổi số điện thoại" : phase === "opening" ? "Đang mở lịch khám mới" : "Đang cập nhật lịch khám");

  return (
    <div id="lckt" className="lk-page-setup">
      <div className="lk-wrap">
        <ClinicBrand />
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          <IconButton variant="ghost" onClick={changePhone} disabled={busy} aria-busy={phase === "leaving" || undefined}>
            {phase === "leaving" ? "Đang đổi số…" : "Đổi số"}
          </IconButton>
        </div>

        <div className="lk-head">
          <h2>Lịch Khám Thai & Những điều lưu ý</h2>
          <p>BSCKII: Nguyễn Trọng Hùng - Bệnh Viện Phụ Sản Trung Ương</p>
        </div>

        <div className="lk-card">
          <div className="lk-flow-note">
            {isEditing ? "✏️ Chỉnh sửa thông tin thai kỳ" : "Thiết lập nhanh theo 3 bước"} — {phone}
          </div>
          <fieldset className="lk-setup-fields" disabled={busy} aria-busy={busy}>
            <legend className="lk-sr-only">Thông tin thai kỳ</legend>
            <ParityStep value={par} onChange={setPar} />
            <TwinStep value={twin} onChange={setTwin} />
            <EddStep
              value={edd}
              onChange={setEdd}
              onSave={handleSave}
              saving={phase === "saving" || phase === "opening"}
              opening={phase === "opening"}
              error={error}
              isEditing={isEditing}
            />
          </fieldset>
        </div>

        {showMcmaWarn && (
          <div className="lk-warn">
            <div className="lk-warn-t">
              ⚠️ Song thai chung một bánh nhau và chung một buồng ối – Nguy cơ cao
            </div>
            <div className="lk-warn-b">
              Song thai MCMA là dạng rất hiếm (~1%) nhưng nguy cơ cao nhất. Lịch chỉ mang tính{" "}
              <strong>tham khảo</strong>. <strong>Bắt buộc</strong> theo dõi tại cơ sở chuyên sâu,
              thường nhập viện từ tuần 26–28 và sinh khoảng 32–34 tuần.{" "}
              <strong>Vui lòng tuân theo hướng dẫn của bác sĩ trực tiếp.</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
