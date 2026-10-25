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
        <span className="lk-step-tt">Chọn lần mang thai</span>
      </div>
      <div className="lk-toggle">
        <ToggleButton active={value === "so"} onClick={() => onChange("so")}>
          👶 Con so<br />(lần đầu)
        </ToggleButton>
        <ToggleButton active={value === "da"} onClick={() => onChange("da")}>
          🤱 Con dạ<br />(từ lần 2)
        </ToggleButton>
      </div>
    </div>
  );
}
