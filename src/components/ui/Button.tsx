import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white border-brand hover:bg-brand-dark disabled:bg-line disabled:text-ink-3 disabled:border-line",
  secondary:
    "bg-white text-ink border-line hover:border-ink-3 disabled:text-ink-3",
  danger: "bg-white text-err border-err hover:bg-err-light",
  ghost: "bg-transparent text-brand border-transparent hover:bg-brand-light",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-1.5 text-[13px]",
  md: "px-5 py-2.5 text-[14.5px]",
  lg: "px-6 py-3.5 text-[15px]",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  full?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  {
    variant = "secondary",
    size = "md",
    full = false,
    iconLeft,
    iconRight,
    className = "",
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      className={[
        "inline-flex items-center justify-center gap-2 rounded border font-semibold tracking-tight transition-colors",
        "disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        full ? "w-full" : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  );
});
