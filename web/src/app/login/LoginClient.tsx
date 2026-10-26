"use client";

import { enterWithPhone } from "@/app/actions/session";
import Button from "@/components/ui/Button";
import { useState, type FormEvent } from "react";
import { useLoadingOverlay } from "@/hooks/useLoadingOverlay";

export default function LoginClient() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useLoadingOverlay(loading, "Đang mở lịch khám của mẹ");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      const result = await enterWithPhone(phone);
      if (result) {
        setError(result.error);
        setLoading(false);
      }
    } catch (err) {
      const digest = err && typeof err === "object" && "digest" in err ? String(err.digest) : "";
      if (!digest.startsWith("NEXT_REDIRECT")) {
        setError("Không vào được. Thử lại.");
        setLoading(false);
      }
    }
  }

  return (
    <form onSubmit={onSubmit} aria-busy={loading}>
      <div className="lk-field" style={{ marginTop: 12 }}>
        <label htmlFor="lkPhone">Số điện thoại</label>
        <input
          id="lkPhone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="0901234567"
          value={phone}
          disabled={loading}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>
      <p style={{ fontSize: "0.82rem", color: "#716b7b", margin: "8px 0 0" }}>
        Số đã dùng trước đó sẽ mở lại đúng lịch khám.
      </p>
      {error ? (
        <p className="lk-form-error" role="alert">{error}</p>
      ) : null}
      <Button type="submit" loading={loading} loadingLabel="Đang mở lịch khám…">
        Vào lịch khám
      </Button>
    </form>
  );
}
