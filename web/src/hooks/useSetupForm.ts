"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { savePregnancyAction } from "@/app/actions/pregnancy";
import { leavePhone } from "@/app/actions/session";
import { twinFromDb, type PregnancyRow } from "@/lib/pregnancy";
import type { ParityKey, TwinKey } from "@/lib/schedule/types";
import { formatEddInput, parseEddInput } from "@/lib/schedule/eddInput";

export function useSetupForm(initialPregnancy: PregnancyRow | null) {
  const router = useRouter();
  const [par, setPar] = useState<ParityKey>(initialPregnancy?.parity ?? "so");
  const [twin, setTwin] = useState<TwinKey>(twinFromDb(initialPregnancy?.pregnancy_type ?? "single"));
  const [edd, setEddValue] = useState(() => formatEddInput(initialPregnancy?.edd ?? ""));
  const [phase, setPhase] = useState<"idle" | "saving" | "opening" | "leaving">("idle");
  const [error, setError] = useState("");
  const locked = useRef(false);

  function setEdd(value: string) {
    setEddValue(value);
    setError("");
  }

  function fail(message: string) {
    locked.current = false;
    setPhase("idle");
    setError(message);
  }

  async function handleSave() {
    if (locked.current) return;
    if (!edd) {
      setError("Mẹ vui lòng nhập ngày dự sinh trước khi lưu.");
      return;
    }
    const isoEdd = parseEddInput(edd);
    if (!isoEdd) {
      setError("Ngày dự sinh chưa hợp lệ. Mẹ nhập đủ ngày/tháng/năm, ví dụ 12/03/2027.");
      return;
    }
    locked.current = true;
    setError("");
    setPhase("saving");
    try {
      const result = await savePregnancyAction(isoEdd, par, twin);
      if (!result.ok) {
        fail(result.error || "Chưa lưu được thông tin. Mẹ vui lòng thử lại.");
        return;
      }
      setPhase("opening");
      router.push("/app");
    } catch {
      fail("Chưa hoàn tất cập nhật. Mẹ kiểm tra kết nối rồi thử lại nhé.");
    }
  }

  async function changePhone() {
    if (locked.current) return;
    locked.current = true;
    setError("");
    setPhase("leaving");
    try {
      await leavePhone();
    } catch (err) {
      const digest = err && typeof err === "object" && "digest" in err ? String(err.digest) : "";
      if (!digest.startsWith("NEXT_REDIRECT")) fail("Chưa đổi được số. Mẹ vui lòng thử lại.");
    }
  }

  return { par, setPar, twin, setTwin, edd, setEdd, phase, error, handleSave, changePhone, busy: phase !== "idle" };
}
