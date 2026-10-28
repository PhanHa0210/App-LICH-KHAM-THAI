import type { ButtonHTMLAttributes, ReactNode } from "react";

const VARIANT_CLASSES = {
  edit: "lk-btn-edit",
  ghost: "lk-btn-ghost",
  contact: "lk-contact-toggle",
  dismiss: "lk-contact-dismiss",
  nav: "lk-nav-item",
  accordion: "ms-accordion-trigger",
} as const;

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANT_CLASSES;
  children: ReactNode;
}

/** Nút tiện ích dùng màu và trạng thái từ CSS chung. */
export default function IconButton({ variant = "ghost", children, className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={`${VARIANT_CLASSES[variant]}${className ? ` ${className}` : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
