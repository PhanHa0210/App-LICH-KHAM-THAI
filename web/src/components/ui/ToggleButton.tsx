import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active: boolean;
  variant?: "default" | "twin";
  children: ReactNode;
}

/**
 * Toggle button dùng class lk-tbtn từ lickham.css.
 * Thêm class "on" khi active=true.
 */
export default function ToggleButton({ active, variant = "default", children, className, ...props }: ToggleButtonProps) {
  return (
    <button
      type="button"
      className={`${variant === "twin" ? "lk-twbtn" : "lk-tbtn"}${active ? " on" : ""}${className ? ` ${className}` : ""}`}
      aria-pressed={active}
      {...props}
    >
      {children}
      <span className="lk-choice-mark" aria-hidden="true">
        {active && <svg viewBox="0 0 16 16" fill="none"><path d="m4 8 2.5 2.5L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </span>
    </button>
  );
}
