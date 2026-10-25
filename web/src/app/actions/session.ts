"use server";

import { redirect } from "next/navigation";
import { normalizePhone } from "@/lib/phone";
import { clearPhone, writePhone } from "@/lib/session";
import { createAdminClient, MISSING_SERVICE_ROLE } from "@/lib/supabase/server";

export type EnterPhoneResult = { ok: false; error: string };

export async function enterWithPhone(raw: string): Promise<EnterPhoneResult> {
  const phone = normalizePhone(raw);
  if (!phone) {
    return {
      ok: false,
      error: "Số điện thoại không hợp lệ. Nhập đủ 10 số, ví dụ 0901234567.",
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { ok: false, error: MISSING_SERVICE_ROLE };

  const { error } = await supabase
    .from("pregnancies")
    .select("id")
    .eq("phone", phone)
    .maybeSingle();

  if (error) return { ok: false, error: error.message };

  writePhone(phone);
  redirect("/app");
}

export async function leavePhone() {
  clearPhone();
  redirect("/login");
}
