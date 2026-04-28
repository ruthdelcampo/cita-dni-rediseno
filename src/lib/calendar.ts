import { MESES } from "./data";

export function buildMonth(year: number, monthIdx: number) {
  const first = new Date(year, monthIdx, 1);
  const startWeekday = (first.getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const cells: ({ day: number; date: Date; isWeekend: boolean; avail: 0 | 1 | 2 | 3 } | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, monthIdx, d);
    const dow = date.getDay();
    const isWeekend = dow === 0 || dow === 6;
    const seed = (year * 372 + monthIdx * 31 + d) % 100;
    let avail: 0 | 1 | 2 | 3 = 0;
    if (!isWeekend) {
      if (seed < 12) avail = 0;
      else if (seed < 30) avail = 1;
      else if (seed < 65) avail = 2;
      else avail = 3;
    }
    cells.push({ day: d, date, isWeekend, avail });
  }
  return { cells, year, monthIdx };
}

export function buildSlots(date: Date | null) {
  if (!date) return [];
  const seed =
    (date.getFullYear() + date.getMonth() * 31 + date.getDate()) % 100;
  const out: { time: string; available: boolean }[] = [];
  for (let h = 9; h <= 13; h++) {
    for (let m = 0; m < 60; m += 20) {
      const t = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      const k = (seed + h * 7 + m) % 7;
      out.push({ time: t, available: k !== 0 && k !== 3 });
    }
  }
  for (let h = 16; h <= 18; h++) {
    for (let m = 0; m < 60; m += 20) {
      const t = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      const k = (seed + h * 11 + m) % 6;
      out.push({ time: t, available: k !== 0 });
    }
  }
  return out;
}

export function fmtFecha(d: Date | null) {
  if (!d) return "";
  return `${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()} de ${d.getFullYear()}`;
}

export function fmtFechaCorta(d: Date | null) {
  if (!d) return "";
  return `${d.getDate()} ${MESES[d.getMonth()].toLowerCase().slice(0, 3)}. ${d.getFullYear()}`;
}
