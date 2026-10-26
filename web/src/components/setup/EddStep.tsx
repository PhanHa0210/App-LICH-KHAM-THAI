import Button from "@/components/ui/Button";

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
            type="date"
            value={value}
            aria-invalid={(!value && !!error) || undefined}
            aria-describedby={error ? "lk-save-error" : undefined}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
      {error && <p id="lk-save-error" className="lk-form-error" role="alert">{error}</p>}
      <Button loading={saving} loadingLabel={opening ? "Đang mở lịch khám…" : "Đang cập nhật lịch…"} onClick={onSave}>
        {isEditing ? "Lưu thay đổi" : "Tạo lịch khám cá nhân hóa"}
      </Button>
    </div>
  );
}
