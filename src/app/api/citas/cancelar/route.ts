import { NextResponse } from "next/server";
import { cancelCita, getCita } from "@/lib/store";
import { verifyCancelToken } from "@/lib/tokens";

export async function POST(req: Request) {
  const body = (await req.json()) as { token?: string; loc?: string };
  let loc: string | null = null;

  if (body.token) {
    const payload = verifyCancelToken(body.token);
    if (!payload) {
      return NextResponse.json({ ok: false, reason: "expired" }, { status: 400 });
    }
    loc = payload.loc;
  } else if (body.loc) {
    loc = body.loc;
  }

  if (!loc) {
    return NextResponse.json({ ok: false, reason: "missing" }, { status: 400 });
  }
  const c = getCita(loc);
  if (!c) {
    return NextResponse.json({ ok: false, reason: "not_found" }, { status: 404 });
  }
  cancelCita(loc);
  return NextResponse.json({ ok: true });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get("t");
  const locParam = url.searchParams.get("loc");

  let loc: string | null = null;
  if (token) {
    const payload = verifyCancelToken(token);
    if (!payload) return NextResponse.json({ valid: false });
    loc = payload.loc;
  } else if (locParam) {
    loc = locParam;
  }

  if (!loc) return NextResponse.json({ valid: false });
  const c = getCita(loc);
  if (!c) return NextResponse.json({ valid: false });
  return NextResponse.json({ valid: true, cita: c });
}
