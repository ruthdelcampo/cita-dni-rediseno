"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Pill } from "@/components/ui/Pill";
import { Icon } from "@/components/Icon";
import { StepHeader, WizardNav } from "@/components/WizardNav";
import { useWizard } from "@/lib/wizard-store";
import { OFICINAS_MADRID } from "@/lib/data";
import type { Oficina } from "@/lib/types";

export default function OficinaPage() {
  const router = useRouter();
  const { state, patch } = useWizard();
  const [search, setSearch] = useState(state.provincia || "Madrid");
  const oficinas = search ? OFICINAS_MADRID : [];

  const select = (o: Oficina) => {
    if (o.saturada) return;
    patch({ provincia: search, oficina: o });
  };

  return (
    <div>
      <StepHeader
        crumb="Provincia y oficina"
        title="¿Dónde quieres tramitarlo?"
        lead="Te mostramos sólo Unidades de Documentación con citas reales disponibles."
      />

      <Field label="Provincia" required>
        <div className="relative">
          <Icon.Search className="absolute left-3 top-3 h-4 w-4 text-ink-3" />
          <Input
            className="pl-10"
            placeholder="Busca tu provincia"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </Field>

      <div className="mb-3 rounded border border-line bg-line-2 px-3 py-2 text-[12px] text-ink-3">
        Demo: en este rediseño sólo hay datos cargados de oficinas de Madrid. Lo que escribas en provincia es decorativo.
      </div>

      {oficinas.length > 0 && (
        <>
          <div className="mb-3 flex flex-col items-start justify-between gap-2.5 md:flex-row md:items-center">
            <div className="text-[13px] font-semibold text-ink">
              {oficinas.length} oficinas · {search}
            </div>
            <button
              onClick={() => select(oficinas[0])}
              className="inline-flex items-center gap-1.5 rounded-sm bg-brand px-3 py-1.5 text-[12.5px] font-bold tracking-[0.3px] text-white"
            >
              <Icon.Clock className="h-3 w-3" /> CITA RÁPIDA
            </button>
          </div>

          <div className="rounded border border-line bg-white">
            {oficinas.map((o, i) => {
              const sel = state.oficina?.id === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => select(o)}
                  disabled={!!o.saturada}
                  className={[
                    "flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left",
                    i < oficinas.length - 1 ? "border-b border-line-2" : "",
                    sel ? "bg-brand-light" : "bg-white",
                    "border-l-[3px]",
                    sel ? "border-l-brand" : "border-l-transparent",
                    o.saturada ? "cursor-not-allowed opacity-55" : "cursor-pointer",
                  ].join(" ")}
                >
                  <div className="flex min-w-0 flex-1 items-start gap-2.5">
                    <Icon.Pin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-ink">{o.nombre}</div>
                      <div className="mt-0.5 text-[12.5px] text-ink-3">{o.direccion}</div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Pill
                          tone={
                            o.saturada
                              ? "red"
                              : o.slots > 20
                              ? "green"
                              : o.slots > 10
                              ? "blue"
                              : "amber"
                          }
                        >
                          {o.saturada ? "Saturada" : `${o.slots} citas`}
                        </Pill>
                        {!o.saturada && (
                          <Pill>
                            <Icon.Clock className="h-2.5 w-2.5" /> Espera {o.espera}
                          </Pill>
                        )}
                        <Pill>{o.distancia}</Pill>
                      </div>
                    </div>
                  </div>
                  {!o.saturada && (
                    <span
                      className={[
                        "mt-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border-[1.5px]",
                        sel ? "border-brand bg-brand" : "border-line bg-white",
                      ].join(" ")}
                      style={{ width: 18, height: 18 }}
                    >
                      {sel && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}

      <WizardNav
        back="/cita/verificacion"
        next="/cita/tramite"
        disabled={!state.oficina}
      />
    </div>
  );
}
