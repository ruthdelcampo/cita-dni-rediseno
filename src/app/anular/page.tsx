"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Header, Footer } from "@/components/Chrome";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/Button";
import { fmtFecha } from "@/lib/calendar";
import type { Cita } from "@/lib/types";

function AnularInner() {
  const sp = useSearchParams();
  const token = sp.get("t");
  const loc = sp.get("loc");
  const [cita, setCita] = useState<Cita | null>(null);
  const [valid, setValid] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const url = token
      ? `/api/citas/cancelar?t=${encodeURIComponent(token)}`
      : loc
      ? `/api/citas/cancelar?loc=${encodeURIComponent(loc)}`
      : null;
    if (!url) {
      setValid(false);
      return;
    }
    fetch(url)
      .then((r) => r.json())
      .then((j) => {
        setValid(j.valid);
        setCita(j.cita ?? null);
      });
  }, [token, loc]);

  const cancelar = async () => {
    const body = token ? { token } : { loc };
    if (!token && !loc) return;
    const res = await fetch("/api/citas/cancelar", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) setDone(true);
  };

  const fromSms = !!token;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[540px] px-4 py-8 md:py-10">
        {valid === null ? (
          <div className="text-ink-3">Verificando…</div>
        ) : !valid ? (
          <div>
            <h1 className="font-serif text-2xl font-semibold">Enlace no válido</h1>
            <p className="mt-2 text-ink-2">
              Este enlace ha expirado, ya se ha usado o el localizador no existe.
              Si quieres anular tu cita, accede desde{" "}
              <a href="/mi-cita?loc=DNI-7K9F2A" className="text-brand">Mi cita</a>.
            </p>
          </div>
        ) : done ? (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-ok bg-ok-light">
              <Icon.Check className="h-7 w-7 text-ok" />
            </div>
            <h1 className="font-serif text-2xl font-semibold">Cita anulada</h1>
            <p className="mt-2 text-ink-2">
              Gracias por avisar con antelación. Tu hueco vuelve al sistema y otra persona podrá usarlo.
            </p>
            <div className="mt-4">
              <a href="/"><Button variant="primary">Solicitar nueva cita</Button></a>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-1.5 text-[12px] text-ink-3">
              {fromSms ? "Acceso desde SMS · token verificado" : "Acceso desde Mi cita"}
            </div>
            <h1 className="m-0 font-serif text-2xl font-semibold">¿Quieres anular esta cita?</h1>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
              {fromSms
                ? "Confirma la anulación con un solo toque. No hace falta volver a meter datos."
                : "Confirma que quieres anularla. El hueco se libera al instante."}
            </p>
            {cita && (
              <div className="mt-3 rounded border border-line bg-white p-4 md:p-5">
                <div className="text-[11.5px] font-bold uppercase tracking-[0.5px] text-ink-3">CITA</div>
                <div className="mt-1 font-serif text-base font-semibold">
                  {cita.servicio.titulo} · {cita.oficina.nombre}
                </div>
                <div className="mt-0.5 text-[13.5px] text-ink-2">
                  {fmtFecha(new Date(cita.fecha))} a las {cita.hora} h
                </div>
              </div>
            )}
            <div className="mt-4 flex flex-col gap-2.5 md:flex-row">
              <Button variant="danger" full onClick={cancelar}>Sí, anular cita</Button>
              <a href={cita ? `/mi-cita?loc=${cita.localizador}` : "/"} className="md:flex-1">
                <Button full>Mantener la cita</Button>
              </a>
            </div>
            {fromSms && (
              <div className="mt-4 text-center text-[12px] text-ink-3">
                Enlace seguro de un solo uso · expira en 1h
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function AnularPage() {
  return (
    <Suspense fallback={<div className="p-8 text-ink-3">Cargando…</div>}>
      <AnularInner />
    </Suspense>
  );
}
