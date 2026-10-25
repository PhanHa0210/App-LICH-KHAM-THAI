import Button from "@/components/ui/Button";

interface EddStepProps {
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
  saving: boolean;
  isEditing: boolean;
}

export default function EddStep({ value, onChange, onSave, saving, isEditing }: EddStepProps) {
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
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
      <Button loading={saving} onClick={onSave}>
        {isEditing ? "Lưu thay đổi" : "Tạo lịch khám cá nhân hóa"}
      </Button>
    </div>
  );
}
