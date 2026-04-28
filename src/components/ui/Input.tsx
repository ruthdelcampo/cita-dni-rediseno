import { forwardRef, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { invalid, className = "", ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      className={[
        "w-full rounded border px-3 py-2.5 text-[14px] outline-none",
        "focus:border-brand focus:ring-2 focus:ring-brand/15",
        invalid ? "border-err" : "border-line",
        className,
      ].join(" ")}
      {...rest}
    />
  );
});
