// Domain types
export type Servicio = {
  id: "dni" | "pasaporte" | "ambos";
  titulo: string;
  subtitulo: string;
  descripcion: string;
  duracion: string;
  coste: string;
};

export type Oficina = {
  id: string;
  nombre: string;
  direccion: string;
  distancia: string;
  espera: string;
  slots: number;
  saturada?: boolean;
};

export type Auth = {
  metodo: "dni" | "dnie" | "denuncia";
  tipo?: "DNI" | "NIE";
  numero?: string;
  letra?: string;
  fecha?: string;
  soporte?: string;
  denuncia?: string;
};

export type Contacto = {
  email: string;
  telefono: string;
  acepta: boolean;
  compromiso: boolean;
};

export type Cita = {
  localizador: string;
  servicio: Servicio;
  oficina: Oficina;
  fecha: string; // ISO
  hora: string;
  auth: Pick<Auth, "tipo" | "numero" | "letra">;
  contacto: Pick<Contacto, "email" | "telefono">;
  estado: "confirmada" | "anulada";
};
