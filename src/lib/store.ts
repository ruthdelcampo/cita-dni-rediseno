// In-memory store for the demo. In real production this would be a DB.
// Pattern: globalThis preserva el store entre hot-reloads en dev y entre
// invocaciones del mismo container en serverless. En Vercel cada cold-start es
// nuevo, así que la cita-demo siempre se reinyecta y las nuevas reservas sólo
// duran mientras el container esté vivo. Para una demo es suficiente.

import type { Cita } from "./types";
import { OFICINAS_MADRID, SERVICIOS } from "./data";

const globalForStore = globalThis as unknown as {
  __citaStore?: Map<string, Cita>;
};

const store: Map<string, Cita> =
  globalForStore.__citaStore ?? new Map<string, Cita>();
globalForStore.__citaStore = store;

// Seed demo cita
const demoLoc = "DNI-7K9F2A";
if (!store.has(demoLoc)) {
  store.set(demoLoc, {
    localizador: demoLoc,
    servicio: SERVICIOS[0],
    oficina: OFICINAS_MADRID[0],
    fecha: new Date(2026, 4, 12).toISOString(),
    hora: "10:20",
    auth: { tipo: "DNI", numero: "12345678", letra: "A" },
    contacto: { email: "maria.garcia@email.es", telefono: "+34 600 555 442" },
    estado: "confirmada",
  });
}

export function getCita(loc: string) {
  return store.get(loc) ?? null;
}

export function saveCita(c: Cita) {
  store.set(c.localizador, c);
}

export function cancelCita(loc: string) {
  const c = store.get(loc);
  if (!c) return false;
  c.estado = "anulada";
  return true;
}

export function newLocalizador() {
  return "DNI-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}
