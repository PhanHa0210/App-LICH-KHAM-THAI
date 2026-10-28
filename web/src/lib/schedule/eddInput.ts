export function isValidEdd(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso.startsWith("0000-")) return false;
  const date = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === iso;
}

export function parseEddInput(value: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;
  const iso = `${match[3]}-${match[2]}-${match[1]}`;
  return isValidEdd(iso) ? iso : null;
}

export function formatEddInput(value: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join("/");
}

export function editEddInput(previous: string, raw: string, caret: number, inputType: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return { value: formatEddInput(raw), caret: 10 };
  let digits = raw.replace(/\D/g, "");
  let before = raw.slice(0, caret).replace(/\D/g, "").length;
  // Deleting a separator should remove the adjacent digit instead of restoring the separator.
  if (inputType.startsWith("delete") && raw.length < previous.length && digits === previous.replace(/\D/g, "")) {
    const index = Math.max(0, before - (inputType === "deleteContentBackward" ? 1 : 0));
    digits = digits.slice(0, index) + digits.slice(index + 1);
    before = index;
  }
  const value = formatEddInput(digits);
  const position = before + (before > 2 ? 1 : 0) + (before > 4 ? 1 : 0);
  return { value, caret: Math.min(position, value.length) };
}
