"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/Icon";

export function PrintButton({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Button
      size={size}
      onClick={() => window.print()}
      iconLeft={<Icon.Print className="h-3.5 w-3.5" />}
    >
      PDF
    </Button>
  );
}
