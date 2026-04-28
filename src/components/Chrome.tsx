import Link from "next/link";
import { Icon } from "./Icon";

export function Header() {
  return (
    <header className="border-b-4 border-brand-dark bg-brand text-white">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-4 py-2 text-[12.5px] opacity-90 md:px-7">
        <span className="font-serif tracking-tight">
          Gobierno de España · Cuerpo Nacional de Policía
        </span>
        <div className="hidden items-center gap-4 md:flex">
          <span className="inline-flex items-center gap-1.5">
            <Icon.Globe className="h-3.5 w-3.5" /> ES · CA · EU · GL · EN
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-4 py-4 md:px-7 md:py-5">
        <Link href="/" className="flex items-center gap-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-white">
            <div className="relative h-5 w-5 bg-brand">
              <div className="absolute inset-[3px] border-[1.5px] border-white" />
            </div>
          </div>
          <div>
            <div className="font-serif text-[16px] font-semibold tracking-tight md:text-[17px]">
              Cita previa eDNI · Pasaporte
            </div>
            <div className="mt-0.5 text-[11.5px] opacity-80">
              Solicitud, consulta o anulación
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-[14px] md:flex">
          <Link href="/" className="opacity-90 hover:opacity-100">Inicio</Link>
          <a className="opacity-75 hover:opacity-100">Ayuda</a>
          <a className="opacity-75 hover:opacity-100">Contactar</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 border-t border-line bg-[#f4f5f8] text-[12.5px] text-ink-3 md:mt-16">
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-3 px-4 py-5 md:px-7 md:py-6">
        <div>© Ministerio del Interior · Dirección General de la Policía</div>
        <div className="flex flex-wrap gap-4">
          <a>Aviso legal</a>
          <a>Privacidad</a>
          <a>Accesibilidad</a>
        </div>
      </div>
    </footer>
  );
}
