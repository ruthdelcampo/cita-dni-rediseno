import type { Oficina, Servicio } from "./types";

export const PROVINCIAS = [
  "A Coruña","Álava","Albacete","Alicante","Almería","Asturias","Ávila","Badajoz","Barcelona",
  "Burgos","Cáceres","Cádiz","Cantabria","Castellón","Ceuta","Ciudad Real","Córdoba","Cuenca",
  "Girona","Granada","Guadalajara","Guipúzcoa","Huelva","Huesca","Islas Baleares","Jaén","La Rioja",
  "Las Palmas","León","Lleida","Lugo","Madrid","Málaga","Melilla","Murcia","Navarra","Ourense",
  "Palencia","Pontevedra","Salamanca","S/C de Tenerife","Segovia","Sevilla","Soria","Tarragona",
  "Teruel","Toledo","Valencia","Valladolid","Vizcaya","Zamora","Zaragoza",
] as const;

export const OFICINAS_MADRID: Oficina[] = [
  { id: "m1", nombre: "Oficina C/ Pradillo, 66", direccion: "C/ Pradillo, 66 · Chamartín", distancia: "1,2 km", espera: "8 min", slots: 12 },
  { id: "m2", nombre: "Oficina C/ Amador de los Ríos, 7", direccion: "C/ Amador de los Ríos, 7 · Centro", distancia: "2,4 km", espera: "15 min", slots: 0, saturada: true },
  { id: "m3", nombre: "Oficina Av. de los Poblados, 51", direccion: "Av. de los Poblados, 51 · Latina", distancia: "5,8 km", espera: "4 min", slots: 24 },
  { id: "m4", nombre: "Oficina C/ Aluche, 27", direccion: "C/ General Fanjul, 10 · Aluche", distancia: "7,1 km", espera: "12 min", slots: 9 },
  { id: "m5", nombre: "Oficina Alcalá de Henares", direccion: "Av. Virgen del Val, 4 · Alcalá", distancia: "31 km", espera: "2 min", slots: 31 },
];

export const SERVICIOS: Servicio[] = [
  { id: "dni", titulo: "DNI", subtitulo: "Documento Nacional de Identidad", descripcion: "Renovar, expedir o duplicar tu DNI.", duracion: "15 min", coste: "12,00 €" },
  { id: "pasaporte", titulo: "Pasaporte", subtitulo: "Pasaporte español", descripcion: "Renovar o expedir tu pasaporte.", duracion: "20 min", coste: "30,00 €" },
  { id: "ambos", titulo: "DNI + Pasaporte", subtitulo: "Tramitar ambos en la misma cita", descripcion: "Aprovecha una sola cita para los dos documentos.", duracion: "30 min", coste: "42,00 €" },
];

export const DOCUMENTOS: Record<Servicio["id"], string[]> = {
  dni: [
    "Una fotografía reciente en color, fondo blanco (32 × 26 mm)",
    "DNI anterior (si lo conservas)",
    "Justificante de pago de la tasa: 12,00 €",
    "Certificado de empadronamiento (sólo si has cambiado de domicilio)",
  ],
  pasaporte: [
    "Una fotografía reciente en color, fondo blanco (32 × 26 mm)",
    "DNI en vigor",
    "Pasaporte anterior (si lo conservas)",
    "Justificante de pago de la tasa: 30,00 €",
  ],
  ambos: [
    "Dos fotografías recientes en color, fondo blanco (32 × 26 mm)",
    "DNI anterior y, si lo conservas, pasaporte anterior",
    "Justificantes de pago de las tasas: 42,00 € en total",
  ],
};

export const MESES = [
  "Enero","Febrero","Marzo","Abril","Mayo","Junio",
  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre",
];
export const DIAS = ["L","M","X","J","V","S","D"];
