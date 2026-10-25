import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  children: ReactNode;
}

/**
 * Primary action button — dùng class lk-btn từ lickham.css.
 * Tự động disable và hiện "Đang xử lý…" khi loading=true.
 */
export default function Button({ loading, disabled, children, className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`lk-btn${className ? ` ${className}` : ""}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? "Đang xử lý…" : children}
    </button>
  );
}
