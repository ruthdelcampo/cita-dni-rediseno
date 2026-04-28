import Link from "next/link";
import { Header, Footer } from "@/components/Chrome";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/Icon";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1180px] px-4 py-8 md:px-7 md:py-10">
        <div className="grid items-start gap-6 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <div>
            <div className="mb-3 text-[11.5px] font-bold uppercase tracking-[1.4px] text-brand">
              Servicio oficial
            </div>
            <h1 className="font-serif text-3xl font-semibold leading-[1.1] tracking-tight md:text-[42px]">
              Solicita, consulta o anula tu cita.
            </h1>
            <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-ink-2 md:text-[16px]">
              Para la obtención o renovación de tu DNIe o pasaporte es imprescindible
              reservar cita previa. Se ruega acudir puntualmente a la cita reservada.
            </p>

            <div className="mt-6 grid gap-2.5 md:max-w-md">
              <Link href="/cita/verificacion" className="block">
                <Button
                  variant="primary"
                  size="lg"
                  full
                  iconRight={<Icon.Arrow className="h-4 w-4" />}
                >
                  Solicitar cita
                </Button>
              </Link>
              <Link href="/mi-cita" className="block">
                <Button
                  size="lg"
                  full
                  iconLeft={<Icon.Search className="h-3.5 w-3.5" />}
                >
                  Consultar o anular cita
                </Button>
              </Link>
            </div>

            <div className="mt-6 rounded border border-line bg-white p-4">
              <div className="mb-2 flex items-center gap-2 text-[13px] font-semibold text-ink">
                <Icon.Info className="h-3.5 w-3.5 text-brand" />
                Antes de empezar, ten a mano:
              </div>
              <ul className="m-0 list-disc pl-5 text-[13px] leading-relaxed text-ink-2">
                <li>Tu DNI o NIE actual (o el código de denuncia si lo has perdido).</li>
                <li>Un correo y un móvil donde recibir el justificante.</li>
                <li>El justificante de pago de la tasa lo puedes obtener tras la cita.</li>
              </ul>
            </div>
          </div>

          <aside className="hidden rounded border border-line bg-white md:block">
            <div className="border-b border-line bg-brand-light px-4 py-3.5">
              <div className="text-[13px] font-bold tracking-[0.3px] text-brand-dark">
                NOTICIAS
              </div>
            </div>
            <div className="space-y-3 p-4 text-[13px] leading-relaxed text-ink-2">
              <p className="m-0">
                <strong className="text-ink">App MIDNI</strong>: ya no es
                necesario solicitar cita previa para la fase de registro en los
                Puestos de Actualización de Documentos (PAD).
              </p>
              <hr className="border-line-2" />
              <p className="m-0">
                Nuevo: ahora puedes <strong>cancelar tu cita en un clic</strong>
                {" "}desde el SMS o correo de recordatorio.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
