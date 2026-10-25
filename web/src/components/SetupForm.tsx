"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { savePregnancyAction } from "@/app/actions/pregnancy";
import { leavePhone } from "@/app/actions/session";
import type { ParityKey, TwinKey } from "@/lib/schedule/types";
import { twinFromDb } from "@/lib/pregnancy";
import type { PregnancyRow } from "@/lib/pregnancy";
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
  const router = useRouter();
  const [par, setPar] = useState<ParityKey>(initialPregnancy?.parity ?? "so");
  const [twin, setTwin] = useState<TwinKey>("don");
  const [edd, setEdd] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialPregnancy) {
      setEdd(initialPregnancy.edd);
      setTwin(twinFromDb(initialPregnancy.pregnancy_type));
      setPar(initialPregnancy.parity ?? "so");
    }
  }, [initialPregnancy]);

  const isEditing = !!initialPregnancy;
  const showMcmaWarn = twin === "mcma";

  const handleSave = useCallback(async () => {
    if (!edd) {
      alert("Vui lòng nhập ngày dự sinh!");
      return;
    }
    setSaving(true);
    const result = await savePregnancyAction(edd, par, twin);
    setSaving(false);
    if (!result.ok) {
      alert(result.error ?? "Không lưu được. Kiểm tra Supabase và chạy migration SQL.");
      return;
    }
    router.push("/app");
    router.refresh();
  }, [edd, par, twin, router]);

  const changePhone = useCallback(() => {
    void leavePhone();
  }, []);

  return (
    <div id="lckt" className="lk-page-setup">
      <div className="lk-wrap">
        <ClinicBrand />
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          <IconButton variant="ghost" onClick={changePhone}>
            Đổi số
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
          <ParityStep value={par} onChange={setPar} />
          <TwinStep value={twin} onChange={setTwin} />
          <EddStep
            value={edd}
            onChange={setEdd}
            onSave={handleSave}
            saving={saving}
            isEditing={isEditing}
          />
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
