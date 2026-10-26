import type { BuildScheduleResult } from "@/lib/schedule/types";
import Button from "@/components/ui/Button";

type Summary = BuildScheduleResult["summary"];

interface ScheduleHeaderProps {
  summary: Summary | null;
  phone: string;
  onEdit: () => void;
  editing?: boolean;
}

/** Thông tin thai kỳ, xếp dọc. Chỉnh sửa mở màn thiết lập. */
export default function ScheduleHeader({ summary, phone, onEdit, editing }: ScheduleHeaderProps) {
  const rows = infoRows(summary, phone);

  return (
    <div className="lk-info-page">
      <div className="lk-greet">
        <div className="lk-kicker">Thông tin</div>
        <h1>Thai kỳ của mẹ</h1>
      </div>
      <div className="lk-info">
        {rows.map((row) => (
          <div key={row.label} className={`lk-info-row${row.mark ? " mark" : ""}`}>
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </div>
        ))}
      </div>
      <Button onClick={onEdit} loading={editing} loadingLabel="Đang mở thông tin…">Chỉnh sửa thông tin</Button>
      <p className="lk-info-note">BSCKII Nguyễn Trọng Hùng — Bệnh Viện Phụ Sản Trung Ương</p>
    </div>
  );
}

function infoRows(summary: Summary | null, phone: string) {
  const rows = [{ label: "Số điện thoại", value: phone, mark: false }];
  if (!summary) return rows;
  return [
    ...rows,
    { label: "Hôm nay", value: summary.fdTd, mark: false },
    { label: "Thai hiện tại", value: summary.gaStr, mark: true },
    { label: "Ngày dự sinh", value: summary.fdEdd, mark: true },
    { label: "Còn lần khám", value: String(summary.nR), mark: false },
    { label: "Siêu âm", value: String(summary.nU), mark: false },
    { label: "Vaccine", value: String(summary.nVx), mark: false },
    { label: "Loại thai", value: summary.twinLabel, mark: false },
    { label: "Lần mang thai", value: summary.parityLabel, mark: false },
  ];
}
