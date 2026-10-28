import IconButton from "@/components/ui/IconButton";

export type ScheduleTab = "soon" | "info";

const ITEMS: { id: ScheduleTab; label: string; d: string }[] = [
  {
    id: "soon",
    label: "Lịch sắp tới",
    d: "M8 3v3m8-3v3M4 8h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  },
  {
    id: "info",
    label: "Thông tin",
    d: "M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-7 9v-1a6 6 0 0 1 12 0v1",
  },
];

export default function ScheduleNav({
  tab,
  onChange,
}: {
  tab: ScheduleTab;
  onChange: (tab: ScheduleTab) => void;
}) {
  return (
    <nav className="lk-bottom-nav" aria-label="Điều hướng">
      {ITEMS.map((item) => (
        <IconButton
          key={item.id}
          variant="nav"
          className={tab === item.id ? "on" : ""}
          aria-current={tab === item.id ? "page" : undefined}
          onClick={() => onChange(item.id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d={item.d} />
          </svg>
          {item.label}
        </IconButton>
      ))}
    </nav>
  );
}
