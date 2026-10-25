"use client";

import { enterWithPhone } from "@/app/actions/session";
import Button from "@/components/ui/Button";
import { useState, type FormEvent } from "react";

export default function LoginClient() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await enterWithPhone(phone);
      if (result) setError(result.error);
    } catch (err) {
      const digest = err && typeof err === "object" && "digest" in err ? String(err.digest) : "";
      if (!digest.startsWith("NEXT_REDIRECT")) {
        setError("Không vào được. Thử lại.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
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
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>
      <p style={{ fontSize: "0.82rem", color: "#716b7b", margin: "8px 0 0" }}>
        Số đã dùng trước đó sẽ mở lại đúng lịch khám.
      </p>
      {error ? (
        <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "10px 0 0" }}>{error}</p>
      ) : null}
      <Button type="submit" loading={loading}>
        Vào lịch khám
      </Button>
    </form>
  );
}
