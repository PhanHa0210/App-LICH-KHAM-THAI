import { cookies } from "next/headers";
import { normalizePhone } from "@/lib/phone";

export const PHONE_COOKIE = "lk_phone";

const COOKIE_BASE = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export function readPhone(): string | null {
  const value = cookies().get(PHONE_COOKIE)?.value;
  if (!value) return null;
  return normalizePhone(value);
}

export function writePhone(phone: string) {
  cookies().set(PHONE_COOKIE, phone, { ...COOKIE_BASE, maxAge: 60 * 60 * 24 * 400 });
}

export function clearPhone() {
  cookies().set(PHONE_COOKIE, "", { ...COOKIE_BASE, maxAge: 0 });
}
