"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icon";
import { StepHeader } from "@/components/WizardNav";
import { Button } from "@/components/ui/Button";
import { useWizard } from "@/lib/wizard-store";
import { fmtFecha } from "@/lib/calendar";

function Row({ label, value, sub, last }: { label: string; value: React.ReactNode; sub?: string; last?: boolean }) {
  return (
    <div className={["flex flex-col gap-1 px-4 py-3.5 md:flex-row md:gap-5 md:px-5", last ? "" : "border-b border-line-2"].join(" ")}>
      <div className="w-32 shrink-0 pt-0.5 text-[11.5px] font-bold uppercase tracking-[0.6px] text-ink-3">{label}</div>
      <div className="flex-1">
        <div className="text-[14px] font-medium text-ink">{value || "—"}</div>
        {sub && <div className="mt-0.5 text-[12px] text-ink-3">{sub}</div>}
      </div>
    </div>
  );
}

export default function ConfirmarPage() {
  const router = useRouter();
  const { state } = useWizard();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/citas", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(state),
      });
      const j = await res.json();
      if (j.localizador) {
        try {
          sessionStorage.setItem(
            "cita-dni-last",
            JSON.stringify({ localizador: j.localizador, cancelToken: j.cancelToken }),
          );
        } catch {}
        router.push(`/cita/hecha?loc=${j.localizador}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const fecha = state.fechaISO ? new Date(state.fechaISO) : null;

  return (
    <div>
      <StepHeader
        crumb="Confirmar"
        title="Revisa y confirma"
        lead="Comprueba los detalles antes de reservar la cita."
      />

      <div className="rounded border border-line bg-white">
        <Row label="Trámite" value={state.servicio?.titulo} sub={state.servicio ? `Tasa: ${state.servicio.coste}` : ""} />
        <Row label="Oficina" value={state.oficina?.nombre} sub={state.oficina?.direccion} />
        <Row label="Fecha y hora" value={`${fmtFecha(fecha)} · ${state.hora ?? ""} h`} sub="Llega 10 min antes" />
        <Row label="Titular" value={`${state.auth.tipo ?? "DNI"} ${state.auth.numero ?? ""}${state.auth.letra ?? ""}`} sub="Verificado" />
        <Row label="Avisos" value={state.contacto.email} sub={state.contacto.telefono} last />
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded border border-[#f3e3b8] bg-warn-light p-4">
        <Icon.Info className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
        <div className="text-[13px] leading-relaxed text-ink-2">
          <strong className="text-ink">Importante:</strong> sólo se reservan citas reales.
          Si no puedes acudir, cancela cuanto antes — el SMS lleva un enlace de cancelación de un clic.
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-2.5 border-t border-line-2 pt-5 md:flex-row md:items-center">
        <Button onClick={() => router.push("/cita/contacto")}>Atrás</Button>
        <Button variant="primary" onClick={submit} disabled={loading}>
          {loading ? "Reservando…" : "Confirmar cita"}
        </Button>
      </div>
    </div>
  );
}
