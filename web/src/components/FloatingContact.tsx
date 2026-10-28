"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import IconButton from "@/components/ui/IconButton";
import ContactIcon from "@/components/contact/ContactIcon";
import ContactPanel from "@/components/contact/ContactPanel";

export default function FloatingContact() {
  const pathname = usePathname();
  const [expandedPath, setExpandedPath] = useState<string | null>(null);
  const open = expandedPath === pathname;

  return (
    <div className={`lk-contact${pathname === "/app" ? " lk-contact-with-nav" : ""}${open ? " lk-contact-open" : ""}`}>
      <div>
        <IconButton variant="contact" aria-label="Liên hệ phòng khám" aria-haspopup="dialog" aria-expanded={open} aria-controls="lk-contact-panel" onClick={() => setExpandedPath(pathname)}>
          <ContactIcon kind="chat" />
        </IconButton>
        <span className="lk-contact-hint" aria-hidden="true">Liên hệ ngay</span>
      </div>
      <ContactPanel open={open} onClose={() => setExpandedPath(null)} />
    </div>
  );
}
