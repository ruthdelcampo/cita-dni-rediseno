import { z } from "zod";

export const dniLetras = "TRWAGMYFPDXBNJZSQVHLCKE";

export function calcularLetra(numero: string) {
  const n = parseInt(numero, 10);
  if (isNaN(n)) return "";
  return dniLetras[n % 23];
}

export const authDniSchema = z.object({
  metodo: z.literal("dni"),
  tipo: z.enum(["DNI", "NIE"]),
  numero: z.string().regex(/^\d{7,8}$/, "Debe tener 7 u 8 dígitos"),
  letra: z.string().regex(/^[A-Z]$/, "Una letra mayúscula"),
  fecha: z
    .string()
    .regex(/^(\d{2}\/\d{2}\/\d{4}|PERMANENTE)$/i, "Formato DD/MM/AAAA o PERMANENTE"),
  soporte: z.string().optional(),
});

export const authDenunciaSchema = z.object({
  metodo: z.literal("denuncia"),
  denuncia: z.string().min(6, "Mínimo 6 caracteres"),
  fecha: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Formato DD/MM/AAAA"),
});

export const authDnieSchema = z.object({
  metodo: z.literal("dnie"),
});

export const authSchema = z.discriminatedUnion("metodo", [
  authDniSchema,
  authDenunciaSchema,
  authDnieSchema,
]);

export const contactoSchema = z.object({
  email: z.string().email("Correo inválido"),
  telefono: z
    .string()
    .regex(/^(\+\d{1,3}\s?)?\d{9,}$/, "Teléfono inválido"),
  acepta: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar la política" }),
  }),
  compromiso: z.literal(true, {
    errorMap: () => ({ message: "Debes confirmar el compromiso" }),
  }),
});
