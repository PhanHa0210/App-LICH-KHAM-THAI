import Image from "next/image";

export default function ContactIcon({ kind }: { kind: "calendar" | "phone" | "zalo" | "messenger" | "chat" }) {
  if (kind === "zalo" || kind === "messenger") {
    return <Image src={`/contact/${kind}.png`} alt="" width={32} height={32} unoptimized />;
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "calendar" ? (
        <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5" /></>
      ) : kind === "phone" ? (
        <path d="m8 3 2 5-3 2c1.5 3 3 4.5 6 6l2-3 5 2v4a2 2 0 0 1-2 2C9 20 4 15 3 6a2 2 0 0 1 2-2Z" />
      ) : (
        <><path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-3-.5L3 21l1.5-5A9 9 0 1 1 21 11Z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></>
      )}
    </svg>
  );
}
