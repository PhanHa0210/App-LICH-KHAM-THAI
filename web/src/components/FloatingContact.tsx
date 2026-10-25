"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import IconButton from "@/components/ui/IconButton";

const CONTACTS = [
  { label: "Xem lịch phòng khám tuần này", detail: "Cập nhật trên fanpage", href: "https://www.facebook.com/sanphukhoamauhong.bshung", icon: "calendar" },
  { label: "Gọi phòng khám", detail: "0938 689 115", href: "tel:0938689115", icon: "phone" },
  { label: "Nhắn Zalo", detail: "Tư vấn cùng phòng khám", href: "https://zalo.me/0938689115", icon: "zalo" },
  { label: "Messenger", detail: "Sản phụ khoa Màu Hồng", href: "https://m.me/sanphukhoamauhong.bshung", icon: "messenger" },
] as const;

function ContactIcon({ kind }: { kind: string }) {
  if (kind === "zalo" || kind === "messenger") {
    return <Image src={`/contact/${kind}.png`} alt="" width={32} height={32} unoptimized />;
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "calendar" ? (
        <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5" /></>
      ) : kind === "phone" ? (
        <path d="m8 3 2 5-3 2c1.5 3 3 4.5 6 6l2-3 5 2v4a2 2 0 0 1-2 2C9 20 4 15 3 6a2 2 0 0 1 2-2Z" />
      ) : (
        <><path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-3-.5L3 21l1.5-5A9 9 0 1 1 21 11Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></>
      )}
    </svg>
  );
}

export default function FloatingContact() {
  const pathname = usePathname();
  const [expandedPath, setExpandedPath] = useState<string | null>(null);
  const open = expandedPath === pathname;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent | FocusEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setExpandedPath(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setExpandedPath(null);
      triggerRef.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`lk-contact${pathname === "/app" ? " lk-contact-with-nav" : ""}${open ? " lk-contact-open" : ""}`}>
      <div ref={triggerRef}>
        <IconButton variant="contact" aria-label={open ? "Đóng liên hệ" : "Liên hệ phòng khám"} aria-expanded={open} aria-controls="lk-contact-panel" onClick={() => setExpandedPath(open ? null : pathname)}>
          {open ? <span className="lk-contact-close" aria-hidden="true">×</span> : <ContactIcon kind="chat" />}
        </IconButton>
        <span className="lk-contact-hint" aria-hidden="true">Cần hỗ trợ?</span>
      </div>
      <section id="lk-contact-panel" className="lk-contact-panel" aria-label="Liên hệ phòng khám" hidden={!open}>
        <p>Phòng khám Màu Hồng</p>
        {CONTACTS.map((contact) => (
          <a key={contact.icon} className={contact.icon === "calendar" ? "lk-contact-featured" : undefined} href={contact.href} target={contact.icon === "phone" ? undefined : "_blank"} rel={contact.icon === "phone" ? undefined : "noopener noreferrer"} onClick={() => setExpandedPath(null)}>
            <span className={`lk-contact-icon lk-contact-${contact.icon}`}><ContactIcon kind={contact.icon} /></span>
            <span><strong>{contact.label}</strong><small>{contact.detail}</small></span>
          </a>
        ))}
      </section>
    </div>
  );
}
