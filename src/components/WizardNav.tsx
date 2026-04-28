"use client";

import Link from "next/link";
import { Button } from "./ui/Button";
import { Icon } from "./Icon";

export function WizardNav({
  back,
  next,
  nextLabel = "Continuar",
  disabled,
  onNext,
}: {
  back?: string;
  next?: string;
  nextLabel?: string;
  disabled?: boolean;
  onNext?: () => void;
}) {
  return (
    <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-2.5 border-t border-line-2 pt-5 md:flex-row md:items-center">
      {back ? (
        <Link href={back as never} className="md:w-auto">
          <Button full iconLeft={<Icon.Back className="h-3.5 w-3.5" />}>
            Atrás
          </Button>
        </Link>
      ) : <div />}
      {next ? (
        <Link
          href={next as never}
          className="md:w-auto"
          aria-disabled={disabled}
          onClick={(e) => disabled && e.preventDefault()}
        >
          <Button
            variant="primary"
            full
            disabled={disabled}
            iconRight={<Icon.Arrow className="h-3.5 w-3.5" />}
          >
            {nextLabel}
          </Button>
        </Link>
      ) : (
        <Button
          variant="primary"
          full
          onClick={onNext}
          disabled={disabled}
          iconRight={<Icon.Arrow className="h-3.5 w-3.5" />}
        >
          {nextLabel}
        </Button>
      )}
    </div>
  );
}

export function StepHeader({
  crumb,
  title,
  lead,
}: {
  crumb: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-5">
      <div className="mb-1.5 text-[12.5px] text-ink-3">
        … › <span className="text-brand">{crumb}</span>
      </div>
      <h1 className="m-0 font-serif text-2xl font-semibold tracking-tight md:text-[30px]">
        {title}
      </h1>
      {lead && <p className="mt-2 max-w-[640px] text-[14.5px] leading-relaxed text-ink-2">{lead}</p>}
    </div>
  );
}
