"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/Icon";
import { StepHeader } from "@/components/WizardNav";
import { useWizard } from "@/lib/wizard-store";
import { authSchema } from "@/lib/validation";
import type { Auth } from "@/lib/types";

export default function VerificacionPage() {
  const router = useRouter();
  const { state, set } = useWizard();
  const [method, setMethod] = useState<Auth["metodo"]>(state.auth.metodo ?? "dni");
  const [data, setData] = useState<Partial<Auth>>(state.auth);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: keyof Auth, v: string) =>
    setData((d) => ({ ...d, [k]: v }));

  const submit = () => {
    const candidate = { ...data, metodo: method };
    const res = authSchema.safeParse(candidate);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.errors.forEach((e) => {
        errs[e.path.join(".")] = e.message;
      });
      setErrors(errs);
      return;
    }
    set("auth", res.data);
    router.push("/cita/oficina");
  };

  return (
    <div>
      <StepHeader
        crumb="Verificación"
        title="Verifica tu identidad"
        lead="Para evitar reservas fraudulentas necesitamos validar quién eres. Sólo te lo pediremos esta vez — después la cancelación o consulta serán de un clic."
      />

      <div className="mb-4 grid grid-cols-1 gap-2.5 md:grid-cols-3">
        {[
          { k: "dni", t: "Datos del DNI/NIE", d: "Lo más rápido si lo tienes a mano", I: Icon.User },
          { k: "dnie", t: "DNI Electrónico", d: "Con lector de DNIe conectado", I: Icon.Lock },
          { k: "denuncia", t: "Código de denuncia", d: "Si has perdido tu DNI", I: Icon.Doc },
        ].map((o) => {
          const sel = method === o.k;
          return (
            <button
              key={o.k}
              onClick={() => setMethod(o.k as Auth["metodo"])}
              className={[
                "rounded border-[1.5px] p-4 text-left transition-colors",
                sel
                  ? "border-brand bg-brand-light"
                  : "border-line bg-white hover:border-ink-3",
                "border-l-4",
                sel ? "border-l-brand" : "border-l-line",
              ].join(" ")}
            >
              <div className="mb-1 flex items-center gap-2.5">
                <o.I className="h-4 w-4 text-brand" />
                <div className="text-[14px] font-semibold text-ink">{o.t}</div>
              </div>
              <div className="text-[12.5px] leading-snug text-ink-3">{o.d}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded border border-line bg-white p-4 md:p-6">
        {method === "dni" && (
          <>
            <div className="mb-4 flex gap-2">
              {(["DNI", "NIE"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => update("tipo", t)}
                  className={[
                    "rounded-sm border px-4 py-1.5 text-[13px] font-semibold",
                    data.tipo === t
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-ink-2",
                  ].join(" ")}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="grid gap-x-3.5 md:grid-cols-[2fr_1fr]">
              <Field label="Número de documento" required error={errors["numero"]}>
                <Input
                  placeholder="00000000"
                  value={data.numero ?? ""}
                  onChange={(e) => update("numero", e.target.value)}
                  invalid={!!errors["numero"]}
                />
              </Field>
              <Field label="Letra" required error={errors["letra"]}>
                <Input
                  maxLength={1}
                  placeholder="A"
                  value={data.letra ?? ""}
                  onChange={(e) => update("letra", e.target.value.toUpperCase())}
                  invalid={!!errors["letra"]}
                />
              </Field>
            </div>
            <div className="grid gap-x-3.5 md:grid-cols-2">
              <Field label="Fecha de validez" required hint="O escribe PERMANENTE" error={errors["fecha"]}>
                <Input
                  placeholder="DD/MM/AAAA"
                  value={data.fecha ?? ""}
                  onChange={(e) => update("fecha", e.target.value)}
                  invalid={!!errors["fecha"]}
                />
              </Field>
              <Field label="Número de soporte" hint="Sólo DNIe (ej. AAA000000)">
                <Input
                  placeholder="AAA000000"
                  value={data.soporte ?? ""}
                  onChange={(e) => update("soporte", e.target.value)}
                />
              </Field>
            </div>
            <div className="mt-1 flex gap-2.5 rounded bg-line-2 p-3 text-[12.5px] text-ink-2">
              <Icon.Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
              <span>
                ¿Dónde encuentro estos datos?{" "}
                <a className="font-semibold text-brand">Ver guía visual del DNI</a>
              </span>
            </div>
          </>
        )}

        {method === "dnie" && (
          <>
            <div className="mb-4 flex items-center gap-4 rounded bg-brand-light p-4">
              <Icon.Lock className="h-7 w-7 shrink-0 text-brand" />
              <div className="text-[13px] leading-relaxed text-ink-2">
                Conecta el lector y asegúrate de que tu DNIe está insertado.
                Pulsa <strong>Continuar</strong> y autoriza el acceso.
              </div>
            </div>
            <div className="text-[12.5px] text-ink-3">
              ¿No tienes lector?{" "}
              <button
                onClick={() => setMethod("dni")}
                className="font-semibold text-brand"
              >
                Cambia a Datos del DNI
              </button>
              .
            </div>
          </>
        )}

        {method === "denuncia" && (
          <>
            <Field label="Código de denuncia" required hint="Lo encontrarás en el justificante de comisaría" error={errors["denuncia"]}>
              <Input
                placeholder="P-2026-000000000"
                value={data.denuncia ?? ""}
                onChange={(e) => update("denuncia", e.target.value)}
                invalid={!!errors["denuncia"]}
              />
            </Field>
            <Field label="Fecha de la denuncia" required error={errors["fecha"]}>
              <Input
                placeholder="DD/MM/AAAA"
                value={data.fecha ?? ""}
                onChange={(e) => update("fecha", e.target.value)}
                invalid={!!errors["fecha"]}
              />
            </Field>
          </>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-2.5 border-t border-line-2 pt-5 md:flex-row md:items-center">
        <Button onClick={() => router.push("/")}>Volver</Button>
        <Button
          variant="primary"
          onClick={submit}
          iconRight={<Icon.Arrow className="h-3.5 w-3.5" />}
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}
