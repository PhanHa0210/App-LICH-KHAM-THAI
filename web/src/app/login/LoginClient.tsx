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
    <form className="lk-login-form" onSubmit={onSubmit} aria-busy={loading}>
      <div className="lk-field">
        <label htmlFor="lkPhone">Số điện thoại</label>
        <input
          id="lkPhone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          aria-describedby="lk-phone-hint"
          aria-invalid={error ? true : undefined}
          placeholder="0901234567"
          value={phone}
          disabled={loading}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>
      <p id="lk-phone-hint" className="lk-login-hint">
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
