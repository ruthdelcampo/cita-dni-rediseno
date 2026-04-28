"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Auth, Contacto, Oficina, Servicio } from "@/lib/types";

export type WizardState = {
  provincia: string;
  oficina: Oficina | null;
  servicio: Servicio | null;
  fechaISO: string | null; // ISO date string
  hora: string | null;
  auth: Partial<Auth>;
  contacto: Partial<Contacto>;
};

const initialState: WizardState = {
  provincia: "",
  oficina: null,
  servicio: null,
  fechaISO: null,
  hora: null,
  auth: { metodo: "dni", tipo: "DNI" },
  contacto: {},
};

type Ctx = {
  state: WizardState;
  set: <K extends keyof WizardState>(k: K, v: WizardState[K]) => void;
  patch: (partial: Partial<WizardState>) => void;
  reset: () => void;
};

const WizardCtx = createContext<Ctx | null>(null);
const STORAGE_KEY = "cita-dni-wizard";

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WizardState>(initialState);

  // Hydrate from sessionStorage
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...initialState, ...JSON.parse(raw) });
    } catch {}
  }, []);

  // Persist
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const set = useCallback<Ctx["set"]>((k, v) => {
    setState((s) => ({ ...s, [k]: v }));
  }, []);
  const patch = useCallback<Ctx["patch"]>((p) => {
    setState((s) => ({ ...s, ...p }));
  }, []);
  const reset = useCallback(() => {
    setState(initialState);
    try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  return (
    <WizardCtx.Provider value={{ state, set, patch, reset }}>
      {children}
    </WizardCtx.Provider>
  );
}

export function useWizard() {
  const ctx = useContext(WizardCtx);
  if (!ctx) throw new Error("useWizard must be inside <WizardProvider>");
  return ctx;
}
