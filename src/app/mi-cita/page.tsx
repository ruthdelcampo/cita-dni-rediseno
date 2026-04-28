import Link from "next/link";
import { Header, Footer } from "@/components/Chrome";
import { getCita } from "@/lib/store";
import { fmtFecha } from "@/lib/calendar";
import { MESES } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/Button";
import { CalendarButton } from "@/components/CalendarButton";
import { PrintButton } from "@/components/PrintButton";
import { buildICS, citaStartISO } from "@/lib/ics";

export default function MiCitaPage({ searchParams }: { searchParams: { loc?: string } }) {
  const loc = searchParams.loc ?? "DNI-7K9F2A";
  const cita = getCita(loc);
  if (!cita) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[720px] px-4 py-10">
          <h1 className="font-serif text-2xl font-semibold">Cita no encontrada</h1>
          <p className="mt-2 text-ink-2">
            El localizador <strong className="font-mono">{loc}</strong> no existe en este servidor.
          </p>
          <p className="mt-2 text-ink-2 text-[13.5px]">
            Si vienes de probar la demo: las citas reservadas en este entorno sólo persisten
            mientras el servidor está vivo. Para ver el flujo de gestión, usa la cita demo:{" "}
            <Link href="/mi-cita?loc=DNI-7K9F2A" className="text-brand">DNI-7K9F2A</Link>.
          </p>
        </main>
        <Footer />
      </div>
    );
  }
  const fecha = new Date(cita.fecha);
  const startISO = citaStartISO(cita.fecha, cita.hora);
  const ics = buildICS({
    uid: `${cita.localizador}@cita-dni-rediseno`,
    title: `Cita ${cita.servicio.titulo} · Policía Nacional`,
    description: `Cita previa para ${cita.servicio.titulo}.\nLocalizador: ${cita.localizador}.\nLleva los documentos requeridos. Llega 10 min antes.`,
    location: `${cita.oficina.nombre} — ${cita.oficina.direccion}`,
    startISO,
    durationMin: 30,
  });
  const cancelHref = `/anular?loc=${cita.localizador}`;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[720px] px-4 py-7 md:px-7 md:py-9">
        <div className="text-[12px] font-bold uppercase tracking-[1.4px] text-ink-3">Mi cita</div>
        <h1 className="m-0 mt-1.5 font-serif text-2xl font-semibold tracking-tight md:text-[30px]">
          {cita.estado === "anulada" ? "Cita anulada" : "Tu cita está confirmada"}
        </h1>
        <p className="mt-1 text-[13.5px] text-ink-3">
          Localizador <strong className="font-mono text-brand">{cita.localizador}</strong>
        </p>

        <div className="mt-4 overflow-hidden rounded border border-line bg-white">
          <div className="grid grid-cols-[100px_1fr] md:grid-cols-[120px_1fr]">
            <div className="bg-brand p-4 text-center text-white md:p-5">
              <div className="text-[10.5px] uppercase tracking-[1px] opacity-85">
                {MESES[fecha.getMonth()].slice(0, 3)}
              </div>
              <div className="my-1 font-serif text-3xl font-bold leading-none md:text-4xl">
                {fecha.getDate()}
              </div>
              <div className="text-[11px] opacity-85">{fecha.getFullYear()}</div>
            </div>
            <div className="p-4 md:p-5">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.5px] text-ink-3">Trámite</div>
              <div className="mt-0.5 font-serif text-base font-semibold text-ink">{cita.servicio.titulo}</div>
              <div className="mt-2.5 flex flex-wrap gap-4">
                <div>
                  <div className="text-[11px] font-semibold text-ink-3">FECHA</div>
                  <div className="text-[13.5px] font-semibold text-ink">{fmtFecha(fecha)}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-ink-3">HORA</div>
                  <div className="text-[13.5px] font-semibold text-ink">{cita.hora} h</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-ink-3">OFICINA</div>
                  <div className="text-[13.5px] font-semibold text-ink">{cita.oficina.nombre}</div>
                  <div className="text-[12px] text-ink-3">{cita.oficina.direccion}</div>
                </div>
              </div>
            </div>
          </div>
          {cita.estado !== "anulada" && (
            <div className="no-print flex flex-wrap gap-2 border-t border-line-2 p-3 md:px-5 md:py-3.5">
              <CalendarButton
                filename={`cita-${cita.localizador}.ics`}
                ics={ics}
                label="Calendario"
                size="sm"
                variant="secondary"
              />
              <Button size="sm" disabled title="No disponible en demo">Modificar fecha</Button>
              <PrintButton size="sm" />
              <Link href={cancelHref} className="md:ml-auto">
                <Button size="sm" variant="danger">Anular cita</Button>
              </Link>
            </div>
          )}
        </div>

        {cita.estado !== "anulada" && (
          <div className="mt-4 flex items-start gap-2.5 rounded border border-[#cdd9ee] bg-brand-light p-4">
            <Icon.Bell className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <div className="text-[13px] leading-relaxed text-ink-2">
              Próximo aviso: <strong className="text-ink">SMS al {cita.contacto.telefono}</strong>{" "}
              · 24h antes con enlace de cancelación de un clic.
            </div>
          </div>
        )}

        {cita.estado === "anulada" && (
          <div className="mt-4 flex items-start gap-2.5 rounded border border-line bg-white p-4">
            <Icon.Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-3" />
            <div className="text-[13px] leading-relaxed text-ink-2">
              Esta cita ya está anulada. Si quieres pedir una nueva,{" "}
              <Link href="/" className="text-brand">vuelve al inicio</Link>.
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
