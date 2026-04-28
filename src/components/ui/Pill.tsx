import type { ReactNode } from "react";

type Tone = "neutral" | "blue" | "green" | "amber" | "red";
const tones: Record<Tone, string> = {
  neutral: "bg-line-2 text-ink-2",
  blue: "bg-brand-light text-brand-dark",
  green: "bg-ok-light text-ok",
  amber: "bg-warn-light text-warn",
  red: "bg-err-light text-err",
};

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-[11.5px] font-semibold",
        tones[tone],
      ].join(" ")}
    >
      {children}
    </span>
  );
}
