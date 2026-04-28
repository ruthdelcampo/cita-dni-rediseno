"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Icon } from "@/components/Icon";
import { StepHeader } from "@/components/WizardNav";
import { Button } from "@/components/ui/Button";
import { useWizard } from "@/lib/wizard-store";
import { contactoSchema } from "@/lib/validation";

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-ink-2">
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={[
          "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-sm border-[1.5px]",
          checked ? "border-brand bg-brand" : "border-line bg-white",
        ].join(" ")}
        style={{ width: 18, height: 18 }}
      >
        {checked && <Icon.Check className="h-3 w-3 text-white" />}
      </button>
      <span onClick={() => onChange(!checked)}>{children}</span>
    </label>
  );
}

export default function ContactoPage() {
  const router = useRouter();
  const { state, set } = useWizard();
  const [d, setD] = useState(state.contacto);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: string, v: string | boolean) => setD((x) => ({ ...x, [k]: v }));

  const submit = () => {
    const res = contactoSchema.safeParse(d);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.errors.forEach((e) => { errs[e.path.join(".")] = e.message; });
      setErrors(errs);
      return;
    }
    set("contacto", res.data);
    router.push("/cita/confirmar");
  };

  return (
    <div>
      <StepHeader
        crumb="Contacto"
        title="¿Dónde te avisamos?"
        lead="Ya hemos validado tu identidad. Sólo necesitamos un email y un móvil para enviarte el justificante y los recordatorios."
      />

      <div className="rounded border border-line bg-white p-4 md:p-6">
        <div className="grid gap-x-4 md:grid-cols-2">
          <Field label="Correo electrónico" required error={errors["email"]}>
            <Input
              placeholder="tu@email.com"
              value={d.email ?? ""}
              onChange={(e) => update("email", e.target.value)}
              invalid={!!errors["email"]}
            />
          </Field>
          <Field
            label="Teléfono móvil"
            required
            hint="Para SMS de recordatorio y cancelación de un clic"
            error={errors["telefono"]}
          >
            <Input
              placeholder="+34 600 000 000"
              value={d.telefono ?? ""}
              onChange={(e) => update("telefono", e.target.value)}
              invalid={!!errors["telefono"]}
            />
          </Field>
        </div>

        <div className="rounded border border-[#cdd9ee] bg-brand-light p-3.5">
          <div className="mb-2.5 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
            <Icon.Bell className="h-3.5 w-3.5 text-brand" /> Recordatorios que recibirás
          </div>
          <div className="grid gap-1.5 text-[13px] text-ink-2">
            {[
              ["7 días antes", "Email con la fecha y la lista de documentos"],
              ["24 horas antes", "SMS con enlace para confirmar o cancelar en un clic"],
              ["2 horas antes", "SMS con la dirección y cómo llegar"],
            ].map(([w, t]) => (
              <div key={w} className="flex items-start gap-2.5">
                <Icon.Check className="mt-0.5 h-3 w-3 shrink-0 text-ok" />
                <div><strong className="text-ink">{w}</strong> · {t}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="my-4 border-t border-line-2" />
        <div className="mb-2.5 text-[13px] font-semibold text-ink">Tu compromiso</div>
        <div className="flex flex-col gap-2.5">
          <Check checked={!!d.compromiso} onChange={(v) => update("compromiso", v)}>
            <strong className="text-ink">Me comprometo a acudir a esta cita.</strong> Si no puedo, cancelaré con al menos 24h de antelación.
          </Check>
          <Check checked={!!d.acepta} onChange={(v) => update("acepta", v)}>
            He leído y acepto la <a className="text-brand">política de privacidad</a>.
          </Check>
          {(errors["compromiso"] || errors["acepta"]) && (
            <div className="text-[12px] text-err">{errors["compromiso"] || errors["acepta"]}</div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-2.5 border-t border-line-2 pt-5 md:flex-row md:items-center">
        <Button onClick={() => router.push("/cita/fecha")}>Atrás</Button>
        <Button variant="primary" onClick={submit} iconRight={<Icon.Arrow className="h-3.5 w-3.5" />}>
          Revisar y confirmar
        </Button>
      </div>
    </div>
  );
}
