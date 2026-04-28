"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useWizard } from "@/lib/wizard-store";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/Button";
import { CalendarButton } from "@/components/CalendarButton";
import { PrintButton } from "@/components/PrintButton";
import { fmtFecha } from "@/lib/calendar";
import { DOCUMENTOS } from "@/lib/data";
import { buildICS, citaStartISO } from "@/lib/ics";

function fmtRecordatorio(d: Date) {
  const dd = d.getDate().toString().padStart(2, "0");
  const mm = (d.getMonth() + 1).toString().padStart(2, "0");
  const hh = d.getHours().toString().padStart(2, "0");
  const min = d.getMinutes().toString().padStart(2, "0");
  return `${dd}/${mm} · ${hh}:${min}`;
}

function HechaInner() {
  const sp = useSearchParams();
  const loc = sp.get("loc") ?? "DNI-DEMO";
  const { state } = useWizard();

  const [cancelToken, setCancelToken] = useState<string | null>(null);
  const [origin, setOrigin] = useState<string>("");

  useEffect(() => {
    setOrigin(window.location.origin);
    try {
      const raw = sessionStorage.getItem("cita-dni-last");
      if (raw) {
        const parsed = JSON.parse(raw) as { localizador: string; cancelToken: string };
        if (parsed.localizador === loc) setCancelToken(parsed.cancelToken);
      }
    } catch {}
  }, [loc]);

  const fecha = state.fechaISO ? new Date(state.fechaISO) : null;
  const docs = DOCUMENTOS[state.servicio?.id ?? "dni"];

  const ics = useMemo(() => {
    if (!state.fechaISO || !state.hora || !state.oficina || !state.servicio) return "";
    const startISO = citaStartISO(state.fechaISO, state.hora);
    return buildICS({
      uid: `${loc}@cita-dni-rediseno`,
      title: `Cita ${state.servicio.titulo} · Policía Nacional`,
      description: `Cita previa para ${state.servicio.titulo}.\nLocalizador: ${loc}.\nLleva los documentos requeridos. Llega 10 min antes.`,
      location: `${state.oficina.nombre} — ${state.oficina.direccion}`,
      startISO,
      durationMin: 30,
    });
  }, [loc, state.fechaISO, state.hora, state.oficina, state.servicio]);

  const recordatorios = useMemo(() => {
    if (!state.fechaISO || !state.hora) return [];
    const start = new Date(citaStartISO(state.fechaISO, state.hora));
    return [
      { etiqueta: "7 días antes", canal: "Email + lista de documentos", at: new Date(start.getTime() - 7 * 24 * 3600 * 1000) },
      { etiqueta: "24 horas antes", canal: "SMS con cancelación de un clic", at: new Date(start.getTime() - 24 * 3600 * 1000) },
      { etiqueta: "2 horas antes", canal: "SMS con dirección y cómo llegar", at: new Date(start.getTime() - 2 * 3600 * 1000) },
    ];
  }, [state.fechaISO, state.hora]);

  const cancelUrlAbsolute =
    cancelToken && origin
      ? `${origin}/anular?t=${encodeURIComponent(cancelToken)}`
      : null;

  return (
    <div className="mx-auto max-w-[720px]">
      <div className="mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-[26px] border-2 border-ok bg-ok-light">
        <Icon.Check className="h-6 w-6 text-ok" />
      </div>
      <h1 className="m-0 font-serif text-2xl font-semibold tracking-tight md:text-[30px]">
        Cita reservada
      </h1>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
        Hemos enviado el justificante a <strong>{state.contacto.email ?? "tu correo"}</strong>
        {" "}y un SMS al <strong>{state.contacto.telefono ?? "tu móvil"}</strong>.
      </p>

      <div className="mt-5 rounded border border-line bg-white p-5 md:p-6">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-dashed border-line pb-3.5 md:flex-row md:items-center">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[1.4px] text-ink-3">Justificante</div>
            <div className="mt-1 font-serif text-xl font-semibold">{state.servicio?.titulo ?? "DNI"}</div>
          </div>
          <div className="text-left md:text-right">
            <div className="text-[11px] font-bold uppercase tracking-[1.4px] text-ink-3">Localizador</div>
            <div className="mt-1 font-mono text-[17px] font-bold tracking-[1px] text-brand">{loc}</div>
          </div>
        </div>
        <div className="grid gap-4 py-4 md:grid-cols-2 md:gap-6">
          <div>
            <div className="text-[11.5px] font-semibold text-ink-3">FECHA Y HORA</div>
            <div className="mt-0.5 text-[15px] font-semibold text-ink">{fmtFecha(fecha)}</div>
            <div className="mt-0.5 text-[13px] text-ink-2">a las {state.hora} h</div>
          </div>
          <div>
            <div className="text-[11.5px] font-semibold text-ink-3">OFICINA</div>
            <div className="mt-0.5 text-[15px] font-semibold text-ink">{state.oficina?.nombre}</div>
            <div className="mt-0.5 text-[13px] text-ink-2">{state.oficina?.direccion}</div>
          </div>
        </div>
        <div className="no-print flex flex-wrap gap-2 border-t border-line-2 pt-3.5">
          {ics ? (
            <CalendarButton
              filename={`cita-${loc}.ics`}
              ics={ics}
              label="Añadir al calendario"
              size="sm"
              variant="primary"
            />
          ) : null}
          <PrintButton size="sm" />
          <Button size="sm" iconLeft={<Icon.Mail className="h-3.5 w-3.5" />} disabled title="Mock — en producción reenviaría el email">Reenviar</Button>
        </div>
      </div>

      {recordatorios.length > 0 && (
        <div className="mt-4 rounded border border-[#cdd9ee] bg-brand-light p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
            <Icon.Bell className="h-3.5 w-3.5 text-brand" /> Recordatorios programados
          </div>
          <div className="grid gap-1.5 text-[13px] text-ink-2">
            {recordatorios.map((r) => (
              <div key={r.etiqueta} className="flex flex-wrap items-baseline gap-x-2">
                <strong className="text-ink">{r.etiqueta}</strong>
                <span className="text-ink-3">·</span>
                <span>{r.canal}</span>
                <span className="ml-auto font-mono text-[12px] text-ink-3">{fmtRecordatorio(r.at)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {cancelUrlAbsolute && (
        <div className="no-print mt-4 rounded border border-[#f3e3b8] bg-warn-light p-4">
          <div className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.5px] text-warn">
            Modo demo · cancelación de un clic
          </div>
          <p className="m-0 text-[13px] leading-relaxed text-ink-2">
            En producción este enlace iría dentro del SMS de las 24 horas. Aquí lo enseño visible
            para que cualquiera pueda probar la anulación sin tocar la consola del servidor:
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <Link href={`/anular?t=${encodeURIComponent(cancelToken!)}`} className="block">
              <Button size="sm" variant="primary">Probar cancelación →</Button>
            </Link>
            <code className="block max-w-full overflow-x-auto rounded border border-line bg-white px-2 py-1 font-mono text-[11.5px] text-ink-2">
              {cancelUrlAbsolute}
            </code>
          </div>
        </div>
      )}

      <div className="mt-4 rounded border border-line bg-white p-4">
        <div className="mb-2.5 flex items-center gap-2 text-[13px] font-semibold text-ink">
          <Icon.Doc className="h-3.5 w-3.5 text-brand" /> Lista de comprobación
        </div>
        <ul className="m-0 grid list-none gap-1.5 p-0">
          {docs.map((d, i) => (
            <li key={i} className="flex gap-2.5 text-[13px] text-ink-2">
              <span className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-sm border-[1.5px] border-line" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="no-print mt-4 flex flex-col gap-2.5 md:flex-row">
        <Link href={`/mi-cita?loc=${loc}`} className="md:flex-1"><Button full>Ver mi cita</Button></Link>
        <Link href="/" className="md:flex-1"><Button full>Solicitar otra cita</Button></Link>
      </div>
    </div>
  );
}

export default function HechaPage() {
  return (
    <Suspense fallback={<div className="p-8 text-ink-3">Cargando…</div>}>
      <HechaInner />
    </Suspense>
  );
}
