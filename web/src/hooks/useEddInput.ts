"use client";

import { useLayoutEffect, useRef, type ChangeEvent } from "react";
import { editEddInput } from "@/lib/schedule/eddInput";

export function useEddInput(value: string, onChange: (value: string) => void) {
  const inputRef = useRef<HTMLInputElement>(null);
  const caretRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (caretRef.current === null) return;
    inputRef.current?.setSelectionRange(caretRef.current, caretRef.current);
    caretRef.current = null;
  });

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const next = editEddInput(value, input.value, input.selectionStart ?? input.value.length,
      (event.nativeEvent as InputEvent).inputType ?? "");
    caretRef.current = next.value === value ? null : next.caret;
    input.value = next.value;
    input.setSelectionRange(next.caret, next.caret);
    onChange(next.value);
  }

  return { inputRef, handleChange };
}
