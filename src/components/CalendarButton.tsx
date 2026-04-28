"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/Icon";

type Props = {
  filename: string;
  ics: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary";
};

export function CalendarButton({
  filename,
  ics,
  label = "Añadir al calendario",
  size = "sm",
  variant = "primary",
}: Props) {
  const onClick = () => {
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <Button
      size={size}
      variant={variant === "primary" ? "primary" : "secondary"}
      onClick={onClick}
      iconLeft={<Icon.Cal className="h-3.5 w-3.5" />}
    >
      {label}
    </Button>
  );
}
