import type { BuildScheduleResult } from "@/lib/schedule/types";
import Button from "@/components/ui/Button";

type Summary = BuildScheduleResult["summary"];

interface ScheduleHeaderProps {
  summary: Summary | null;
  onEdit: () => void;
  editing?: boolean;
}

/** Thẻ thai kỳ để xem và chia sẻ, không hiển thị thông tin liên hệ. */
export default function ScheduleHeader({ summary, onEdit, editing }: ScheduleHeaderProps) {
  const stats = summary ? [
    { label: "Lần khám", value: summary.nR },
    { label: "Siêu âm", value: summary.nU },
    { label: "Vaccine", value: summary.nVx },
  ] : [];

  return (
    <div className="lk-info-page">
      <section className="lk-info-card" aria-labelledby="lk-info-title">
        <header className="lk-info-heading">
          <h1 id="lk-info-title">Thai kỳ của mẹ</h1>
        </header>
        {summary ? (
          <>
            <div className="lk-info-age">
              <span>Tuổi thai</span>
              <strong>{summary.gaStr}</strong>
              <span className="lk-info-date">Hôm nay · {summary.fdTd}</span>
            </div>
            <dl className="lk-info-details">
              <div className="lk-info-due">
                <dt>Ngày dự sinh</dt>
                <dd>{summary.fdEdd}</dd>
              </div>
              <div>
                <dt>Loại thai</dt>
                <dd>{summary.twinLabel}</dd>
              </div>
              <div>
                <dt>Lần mang thai</dt>
                <dd>{summary.parityLabel}</dd>
              </div>
            </dl>
            <div className="lk-info-upcoming">
              <div className="lk-kicker">Còn lại</div>
              <dl className="lk-info-stats">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </>
        ) : (
          <p className="lk-info-unavailable">Chưa có thông tin thai kỳ. Mẹ cập nhật thông tin để xem nhé.</p>
        )}
      </section>
      <Button onClick={onEdit} loading={editing} loadingLabel="Đang mở thông tin…">Chỉnh sửa thông tin</Button>
      <p className="lk-info-note">
        <strong>BSCKII Nguyễn Trọng Hùng</strong>
        <span>Bệnh viện Phụ Sản Trung Ương</span>
      </p>
    </div>
  );
}
