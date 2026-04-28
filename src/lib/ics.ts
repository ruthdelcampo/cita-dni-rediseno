// Genera un .ics RFC5545 mínimo para una cita.
// No depende de librerías — el formato es lo bastante simple.

export type IcsEvent = {
  uid: string;
  title: string;
  description: string;
  location: string;
  startISO: string; // ISO date+time (UTC o con offset)
  durationMin: number;
};

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function toIcsUtc(d: Date) {
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    "Z"
  );
}

function escape(s: string) {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildICS(ev: IcsEvent): string {
  const start = new Date(ev.startISO);
  const end = new Date(start.getTime() + ev.durationMin * 60 * 1000);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//cita-dni-rediseno//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.uid}`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${escape(ev.title)}`,
    `DESCRIPTION:${escape(ev.description)}`,
    `LOCATION:${escape(ev.location)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:Recordatorio: ${escape(ev.title)}`,
    "TRIGGER:-PT24H",
    "END:VALARM",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:Tu cita es en 2 horas`,
    "TRIGGER:-PT2H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function citaStartISO(fechaISO: string, hora: string): string {
  // fechaISO viene como medianoche local; combinamos con la hora local.
  const f = new Date(fechaISO);
  const [hh, mm] = hora.split(":").map((x) => parseInt(x, 10));
  const local = new Date(f.getFullYear(), f.getMonth(), f.getDate(), hh || 0, mm || 0, 0);
  return local.toISOString();
}
