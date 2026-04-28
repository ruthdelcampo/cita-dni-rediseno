"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";

export const STEPS = [
  { key: "verificacion", label: "Verificación", path: "/cita/verificacion" },
  { key: "oficina",      label: "Provincia y oficina", path: "/cita/oficina" },
  { key: "tramite",      label: "Trámite", path: "/cita/tramite" },
  { key: "fecha",        label: "Fecha y hora", path: "/cita/fecha" },
  { key: "contacto",     label: "Contacto", path: "/cita/contacto" },
  { key: "confirmar",    label: "Confirmar", path: "/cita/confirmar" },
] as const;

export function currentStepIdx(pathname: string) {
  return STEPS.findIndex((s) => pathname.startsWith(s.path));
}

export function Stepper() {
  const pathname = usePathname();
  const cur = currentStepIdx(pathname);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 pr-6 md:block">
        <div className="sticky top-6">
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-[1.4px] text-ink-3">
            Solicitud de cita
          </div>
          <ol className="m-0 list-none p-0">
            {STEPS.map((s, i) => {
              const done = i < cur, isCur = i === cur;
              const clickable = i <= cur;
              const Body = (
                <div className="relative flex items-start gap-3 py-2.5">
                  {i < STEPS.length - 1 && (
                    <span
                      className={[
                        "absolute left-[11px] top-8 bottom-[-6px] w-px",
                        done ? "bg-brand" : "bg-line",
                      ].join(" ")}
                    />
                  )}
                  <span
                    className={[
                      "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-[1.5px] text-[11.5px] font-semibold",
                      done
                        ? "border-brand bg-brand text-white"
                        : isCur
                        ? "border-brand bg-white text-brand"
                        : "border-line bg-white text-ink-3",
                    ].join(" ")}
                  >
                    {done ? <Icon.Check className="h-3 w-3" /> : i + 1}
                  </span>
                  <span
                    className={[
                      "pt-0.5 text-[13.5px]",
                      isCur ? "font-semibold text-ink" : done ? "text-ink-2" : "text-ink-3",
                    ].join(" ")}
                  >
                    {s.label}
                  </span>
                </div>
              );
              return (
                <li key={s.key}>
                  {clickable ? (
                    <Link href={s.path} className="block">{Body}</Link>
                  ) : (
                    Body
                  )}
                </li>
              );
            })}
          </ol>
          <div className="mt-5 rounded border border-line bg-brand-light p-3">
            <div className="mb-1 text-[11.5px] font-semibold text-brand-dark">
              ¿Necesitas ayuda?
            </div>
            <div className="text-[12px] leading-snug text-ink-2">
              Llama al <strong className="text-ink">060</strong> · L–V 9–19h
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile progress bar */}
      <div className="border-b border-line bg-white px-4 py-3 md:hidden">
        <div className="mb-1.5 flex justify-between text-[11.5px] text-ink-3">
          <span className="font-semibold text-brand">
            Paso {cur + 1} de {STEPS.length}
          </span>
          <span>{STEPS[cur]?.label}</span>
        </div>
        <div className="h-1 overflow-hidden rounded-sm bg-line-2">
          <div
            className="h-full bg-brand transition-[width] duration-300"
            style={{ width: `${((cur + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </>
  );
}
