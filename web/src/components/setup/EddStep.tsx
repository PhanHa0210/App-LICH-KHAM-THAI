"use client";

import Button from "@/components/ui/Button";
import { useEddInput } from "@/hooks/useEddInput";
import { parseEddInput } from "@/lib/schedule/eddInput";

interface EddStepProps {
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
  saving: boolean;
  opening?: boolean;
  error?: string;
  isEditing: boolean;
}

export default function EddStep({ value, onChange, onSave, saving, opening, error, isEditing }: EddStepProps) {
  const { inputRef, handleChange } = useEddInput(value, onChange);
  return (
    <div className="lk-step">
      <div className="lk-step-head">
        <span className="lk-step-no">3</span>
        <span className="lk-step-tt">Nhập ngày dự sinh (EDD)</span>
      </div>
      <div className="lk-row">
        <div className="lk-field">
          <label htmlFor="lkEdd">Ngày dự sinh (EDD)</label>
          <input
            id="lkEdd"
            ref={inputRef}
            className="lk-edd-input"
            type="text"
            inputMode="numeric"
            enterKeyHint="done"
            autoComplete="off"
            placeholder="dd/mm/yyyy"
            maxLength={10}
            value={value}
            aria-invalid={(!!error && !parseEddInput(value)) || undefined}
            aria-describedby={`lk-edd-hint${error ? " lk-save-error" : ""}`}
            onChange={handleChange}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSave();
              }
            }}
          />
          <p id="lk-edd-hint" className="lk-field-hint">Nhập 8 số theo thứ tự ngày, tháng, năm.</p>
        </div>
      </div>
      {error && <p id="lk-save-error" className="lk-form-error" role="alert">{error}</p>}
      <Button loading={saving} loadingLabel={opening ? "Đang mở lịch khám…" : "Đang cập nhật lịch…"} onClick={onSave}>
        {isEditing ? "Lưu thay đổi" : "Tạo lịch khám cá nhân hóa"}
      </Button>
    </div>
  );
}
