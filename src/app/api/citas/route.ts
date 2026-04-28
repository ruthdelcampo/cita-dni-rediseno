import { NextResponse } from "next/server";
import { saveCita, newLocalizador } from "@/lib/store";
import { makeCancelToken } from "@/lib/tokens";
import { OFICINAS_MADRID, SERVICIOS } from "@/lib/data";

// Mock SMS/email — in real prod, hand off to provider.
function sendSms(to: string, msg: string) {
  console.log(`[SMS → ${to}] ${msg}`);
}

export async function POST(req: Request) {
  const body = await req.json();
  const localizador = newLocalizador();
  const oficina =
    OFICINAS_MADRID.find((o) => o.id === body.oficina?.id) ?? OFICINAS_MADRID[0];
  const servicio =
    SERVICIOS.find((s) => s.id === body.servicio?.id) ?? SERVICIOS[0];

  saveCita({
    localizador,
    servicio,
    oficina,
    fecha: body.fechaISO,
    hora: body.hora,
    auth: body.auth ?? {},
    contacto: body.contacto ?? {},
    estado: "confirmada",
  });

  const cancelToken = makeCancelToken(localizador);
  const cancelUrl = `/anular?t=${encodeURIComponent(cancelToken)}`;
  sendSms(
    body.contacto?.telefono ?? "",
    `Cita ${localizador} el ${body.fechaISO} a las ${body.hora}. Cancelar: ${cancelUrl}`,
  );

  return NextResponse.json({ localizador, cancelToken });
}
