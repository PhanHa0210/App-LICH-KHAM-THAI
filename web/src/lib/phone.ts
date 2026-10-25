/** Chuẩn hóa SĐT Việt Nam về dạng 0 + 9 chữ số. Không hợp lệ thì trả null. */
export function normalizePhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("84")) digits = digits.slice(2);
  if (digits.length === 9) digits = `0${digits}`;
  if (!/^0\d{9}$/.test(digits)) return null;
  return digits;
}
