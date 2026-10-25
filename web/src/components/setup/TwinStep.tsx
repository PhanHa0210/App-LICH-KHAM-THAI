import type { TwinKey } from "@/lib/schedule/types";
import ToggleButton from "@/components/ui/ToggleButton";

const TWIN_OPTIONS = [
  { key: "don",  name: "🤰 Thai đơn",                      desc: "(1 thai nhi)" },
  { key: "dcda", name: "👶👶 Song thai khác nhau hoàn toàn", desc: "(2 bánh nhau · 2 túi ối)" },
  { key: "mcda", name: "👶👶 Song thai chung bánh nhau",     desc: "(1 bánh nhau · 2 túi ối)" },
  { key: "mcma", name: "⚠️ Song thai chung tất cả",         desc: "(1 bánh nhau · 1 túi ối)" },
] as const;

interface TwinStepProps {
  value: TwinKey;
  onChange: (v: TwinKey) => void;
}

export default function TwinStep({ value, onChange }: TwinStepProps) {
  return (
    <div className="lk-step">
      <div className="lk-step-head">
        <span className="lk-step-no">2</span>
        <span id="lk-twin-title" className="lk-step-tt">Chọn loại thai kỳ</span>
      </div>
      <div className="lk-twin" role="group" aria-labelledby="lk-twin-title">
        {TWIN_OPTIONS.map(({ key, name, desc }) => (
          <ToggleButton
            key={key}
            variant="twin"
            active={value === key}
            onClick={() => onChange(key)}
          >
            <span className="tw-n">{name}</span>
            <span className="tw-d">{desc}</span>
          </ToggleButton>
        ))}
      </div>
    </div>
  );
}
