"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { StepHeader, WizardNav } from "@/components/WizardNav";
import { useWizard } from "@/lib/wizard-store";
import { SERVICIOS, DOCUMENTOS } from "@/lib/data";

export default function TramitePage() {
  const { state, set } = useWizard();

  return (
    <div>
      <StepHeader
        crumb="Trámite"
        title="¿Qué quieres tramitar?"
        lead={`${state.oficina?.nombre ?? ""} · ${state.provincia}`}
      />

      <div className="grid gap-2.5">
        {SERVICIOS.map((s) => {
          const sel = state.servicio?.id === s.id;
          return (
            <button
              key={s.id}
              onClick={() => set("servicio", s)}
              className={[
                "flex items-center justify-between gap-3 rounded border p-4 text-left md:p-5",
                sel ? "border-brand bg-brand-light" : "border-line bg-white",
                "border-l-4",
                sel ? "border-l-brand" : "border-l-line",
              ].join(" ")}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className={[
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded border border-line",
                    sel ? "bg-brand text-white" : "bg-white text-brand",
                  ].join(" ")}
                >
                  <Icon.Doc className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-serif text-[15.5px] font-semibold text-ink">{s.titulo}</div>
                  <div className="mt-0.5 text-[12.5px] text-ink-3">{s.descripcion}</div>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-[13px] font-semibold text-ink">{s.duracion}</div>
                <div className="mt-0.5 text-[11.5px] text-ink-3">Tasa {s.coste}</div>
              </div>
            </button>
          );
        })}
      </div>

      {state.servicio && (
        <div className="mt-4 flex items-start gap-2.5 rounded border border-[#f3e3b8] bg-warn-light p-4">
          <Icon.Doc className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
          <div>
            <div className="text-[13.5px] font-semibold text-ink">
              Documentación que debes traer
            </div>
            <ul className="mt-1.5 list-disc pl-5 text-[12.5px] leading-relaxed text-ink-2">
              {DOCUMENTOS[state.servicio.id].map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <div className="mt-2 text-[12px] text-ink-3">
              Si no acudes con todo, tendrás que pedir nueva cita.
            </div>
          </div>
        </div>
      )}

      <WizardNav
        back="/cita/oficina"
        next="/cita/fecha"
        disabled={!state.servicio}
      />
    </div>
  );
}
