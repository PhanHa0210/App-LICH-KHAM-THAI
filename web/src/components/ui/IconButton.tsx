import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "edit" | "ghost" | "contact";
  children: ReactNode;
}

/**
 * Small utility button.
 * variant="edit"  → lk-btn-edit (trong sticky header)
 * variant="ghost" → nút nhỏ viền xám (đăng xuất)
 */
export default function IconButton({ variant = "ghost", children, className, ...props }: IconButtonProps) {
  if (variant === "edit" || variant === "contact") {
    return (
      <button
        type="button"
        className={`${variant === "contact" ? "lk-contact-toggle" : "lk-btn-edit"}${className ? ` ${className}` : ""}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      style={{
        fontSize: "0.78rem",
        fontWeight: 800,
        color: "#b34262",
        background: "rgba(255,255,255,.9)",
        border: "1px solid #fff",
        borderRadius: 12,
        padding: "8px 12px",
        cursor: "pointer",
        fontFamily: "inherit",
        boxShadow: "0 2px 8px rgba(54,38,48,.08)",
      }}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
