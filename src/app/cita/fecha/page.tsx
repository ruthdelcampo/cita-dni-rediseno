"use client";

import { useMemo, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { StepHeader, WizardNav } from "@/components/WizardNav";
import { useWizard } from "@/lib/wizard-store";
import { buildMonth, buildSlots, fmtFecha } from "@/lib/calendar";
import { MESES, DIAS } from "@/lib/data";

export default function FechaPage() {
  const { state, patch } = useWizard();
  const today = useRef(new Date(2026, 4, 5));
  const [view, setView] = useState({ y: 2026, m: 4 });
  const month = useMemo(() => buildMonth(view.y, view.m), [view]);
  const fecha = state.fechaISO ? new Date(state.fechaISO) : null;
  const slots = useMemo(() => buildSlots(fecha), [state.fechaISO]);

  const navMonth = (d: number) => {
    let m = view.m + d, y = view.y;
    if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; }
    setView({ y, m });
  };

  const colors = ["#fee2e2", "#fef3c7", "#dbeafe", "#d1fae5"];

  return (
    <div>
      <StepHeader
        crumb="Fecha y hora"
        title="Elige fecha y hora"
        lead={`${state.oficina?.nombre ?? ""} · ${state.servicio?.titulo ?? ""}`}
      />

      <div className="grid gap-5 md:grid-cols-[1fr_300px] md:gap-6">
        <div className="rounded border border-line bg-white p-4 md:p-5">
          <div className="mb-3 flex items-center justify-between">
            <button
              onClick={() => navMonth(-1)}
              className="flex h-7 w-7 items-center justify-center rounded border border-line bg-white"
            >
              <Icon.Back className="h-3 w-3 text-ink-2" />
            </button>
            <div className="font-serif text-[15px] font-semibold">
              {MESES[view.m]} {view.y}
            </div>
            <button
              onClick={() => navMonth(1)}
              className="flex h-7 w-7 items-center justify-center rounded border border-line bg-white"
            >
              <Icon.Chevron className="h-3 w-3 text-ink-2" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-[3px]">
            {DIAS.map((d) => (
              <div
                key={d}
                className="py-1 text-center text-[10.5px] font-bold tracking-[0.5px] text-ink-3"
              >
                {d}
              </div>
            ))}
            {month.cells.map((c, i) => {
              if (!c) return <div key={i} />;
              const sel = fecha && c.date.toDateString() === fecha.toDateString();
              const past = c.date < today.current;
              const disabled = past || c.isWeekend || c.avail === 0;
              return (
                <button
                  key={i}
                  disabled={disabled}
                  onClick={() => patch({ fechaISO: c.date.toISOString(), hora: null })}
                  className={[
                    "relative h-10 rounded-sm text-[13px] outline outline-1 outline-line-2 md:h-11",
                    sel
                      ? "bg-brand font-semibold text-white outline-none"
                      : disabled
                      ? "text-ink-3 opacity-40"
                      : "bg-white text-ink hover:border-brand",
                  ].join(" ")}
                >
                  <div>{c.day}</div>
                  {!disabled && !sel && (
                    <span
                      className="absolute bottom-1 left-1/2 h-[2.5px] w-3.5 -translate-x-1/2 rounded-sm"
                      style={{ background: colors[c.avail] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 border-t border-line-2 pt-3 text-[11px] text-ink-3">
            {[["#d1fae5","Muchas"],["#dbeafe","Algunas"],["#fef3c7","Pocas"],["#fee2e2","Sin huecos"]].map(([c,l]) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className="h-[2.5px] w-3 rounded-sm" style={{ background: c }} /> {l}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2.5 text-[13px] font-semibold text-ink">
            {fecha ? `Horarios · ${fmtFecha(fecha)}` : "Selecciona un día"}
          </div>
          {fecha ? (
            <div className="grid max-h-[360px] grid-cols-4 gap-1.5 overflow-auto md:grid-cols-2">
              {slots.map((s) => {
                const sel = state.hora === s.time;
                return (
                  <button
                    key={s.time}
                    disabled={!s.available}
                    onClick={() => patch({ hora: s.time })}
                    className={[
                      "rounded-sm border py-2 text-[13.5px] font-semibold tabular-nums",
                      sel
                        ? "border-brand bg-brand text-white"
                        : s.available
                        ? "border-line bg-white text-ink hover:border-brand"
                        : "border-line bg-line-2 text-ink-3 line-through cursor-not-allowed",
                    ].join(" ")}
                  >
                    {s.time}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded border border-dashed border-line p-5 text-center text-[13px] text-ink-3">
              Las horas disponibles aparecerán aquí.
            </div>
          )}
          <div className="mt-3 rounded border border-line bg-white p-3">
            <div className="mb-1 flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
              <Icon.Bell className="h-3 w-3 text-brand" /> ¿Prefieres antes?
            </div>
            <div className="text-[12px] leading-snug text-ink-3">
              Apúntate a la lista de espera y te avisamos cuando alguien cancele.
            </div>
            <button className="mt-2 rounded-sm border border-brand px-3 py-1 text-[12px] font-semibold text-brand">
              Avisarme de huecos →
            </button>
          </div>
        </div>
      </div>

      <WizardNav
        back="/cita/tramite"
        next="/cita/contacto"
        disabled={!state.fechaISO || !state.hora}
      />
    </div>
  );
}
