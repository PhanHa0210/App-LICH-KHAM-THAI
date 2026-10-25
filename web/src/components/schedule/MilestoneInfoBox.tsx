import { memo } from "react";

interface MilestoneInfoBoxProps {
  icon: string;
  title: string;
  items?: string[];
  da?: boolean;
}

/** Hộp thông tin (siêu âm / xét nghiệm / thăm khám / vaccine) trong từng mốc lịch. */
const MilestoneInfoBox = memo(function MilestoneInfoBox({ icon, title, items, da }: MilestoneInfoBoxProps) {
  if (!items?.length) return null;
  return (
    <div className={`ms-bx${da ? " da" : ""}`}>
      <div className="ms-bt">
        {icon} {title}
      </div>
      <ul className="ms-bl">
        {items.map((i, k) => (
          <li key={k} dangerouslySetInnerHTML={{ __html: i }} />
        ))}
      </ul>
    </div>
  );
});

export default MilestoneInfoBox;
