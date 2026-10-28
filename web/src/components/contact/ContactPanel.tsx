"use client";

import { useContactDialog } from "@/hooks/useContactDialog";
import IconButton from "@/components/ui/IconButton";
import ContactIcon from "./ContactIcon";

const CONTACTS = [
  { label: "Xem lịch phòng khám tuần này", detail: "Cập nhật trên fanpage", href: "https://www.facebook.com/sanphukhoamauhong.bshung", icon: "calendar" },
  { label: "Gọi phòng khám", detail: "0938 689 115", href: "tel:0938689115", icon: "phone" },
  { label: "Nhắn Zalo", detail: "Tư vấn cùng phòng khám", href: "https://zalo.me/0938689115", icon: "zalo" },
  { label: "Messenger", detail: "Sản phụ khoa Màu Hồng", href: "https://m.me/sanphukhoamauhong.bshung", icon: "messenger" },
] as const;

export default function ContactPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useContactDialog(open);

  return (
    <dialog
      ref={dialogRef}
      id="lk-contact-panel"
      className="lk-contact-panel"
      aria-labelledby="lk-contact-title"
      aria-describedby="lk-contact-clinic"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
    >
      <header className="lk-contact-panel-header">
        <div>
          <p id="lk-contact-clinic" className="lk-contact-eyebrow">Phòng khám Màu Hồng</p>
          <h2 id="lk-contact-title">Liên hệ ngay</h2>
        </div>
        <IconButton variant="dismiss" autoFocus aria-label="Đóng liên hệ" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </IconButton>
      </header>
      <div className="lk-contact-links">
        {CONTACTS.map((contact) => (
          <a key={contact.icon} className={contact.icon === "calendar" ? "lk-contact-featured" : undefined} href={contact.href} target={contact.icon === "phone" ? undefined : "_blank"} rel={contact.icon === "phone" ? undefined : "noopener noreferrer"} onClick={onClose}>
            <span className={`lk-contact-icon lk-contact-${contact.icon}`}><ContactIcon kind={contact.icon} /></span>
            <span className="lk-contact-copy"><strong>{contact.label}</strong><small>{contact.detail}</small></span>
            <svg className="lk-contact-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </a>
        ))}
      </div>
    </dialog>
  );
}
