import type { ParityKey } from "@/lib/schedule/types";
import ToggleButton from "@/components/ui/ToggleButton";

interface ParityStepProps {
  value: ParityKey;
  onChange: (v: ParityKey) => void;
}

export default function ParityStep({ value, onChange }: ParityStepProps) {
  return (
    <div className="lk-step">
      <div className="lk-step-head">
        <span className="lk-step-no">1</span>
        <span id="lk-parity-title" className="lk-step-tt">Chọn lần mang thai</span>
      </div>
      <div className="lk-toggle" role="group" aria-labelledby="lk-parity-title">
        <ToggleButton active={value === "so"} onClick={() => onChange("so")}>
          <span className="tw-n">👶 Con so</span>
          <span className="tw-d">Lần đầu</span>
        </ToggleButton>
        <ToggleButton active={value === "da"} onClick={() => onChange("da")}>
          <span className="tw-n">🤱 Con dạ</span>
          <span className="tw-d">Từ lần 2</span>
        </ToggleButton>
      </div>
    </div>
  );
}
