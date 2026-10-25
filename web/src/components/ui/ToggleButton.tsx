import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active: boolean;
  children: ReactNode;
}

/**
 * Toggle button dùng class lk-tbtn từ lickham.css.
 * Thêm class "on" khi active=true.
 */
export default function ToggleButton({ active, children, className, ...props }: ToggleButtonProps) {
  return (
    <button
      type="button"
      className={`lk-tbtn${active ? " on" : ""}${className ? ` ${className}` : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
