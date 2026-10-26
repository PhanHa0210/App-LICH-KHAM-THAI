import type { ButtonHTMLAttributes, ReactNode } from "react";
import LoadingSpinner from "./LoadingSpinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
}

/**
 * Primary action button — dùng class lk-btn từ lickham.css.
 * Giữ kích thước nút và chặn bấm lặp khi đang xử lý.
 */
export default function Button({ loading, loadingLabel = "Đang xử lý…", disabled, children, className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`lk-btn${className ? ` ${className}` : ""}`}
      disabled={disabled || loading}
      {...props}
      aria-busy={loading || undefined}
    >
      <span className="lk-btn-content" aria-hidden={loading || undefined}>{children}</span>
      {loading && <span className="lk-btn-progress"><LoadingSpinner />{loadingLabel}</span>}
    </button>
  );
}
