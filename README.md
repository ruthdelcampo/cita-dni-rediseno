# Cita previa DNI · Rediseño no oficial

Rediseño completo del flujo de **cita previa para DNI y pasaporte** de la Policía Nacional, hecho como ejercicio para argumentar una tesis: **el frontend de los servicios públicos ya no es el cuello de botella técnico que era**. Con un LLM como copiloto, una persona con criterio puede tener un punto de partida defendible en un fin de semana.

> ⚠️ **Esto NO es un sitio oficial.** Es un proyecto personal, sin afiliación con la Policía Nacional ni con el Ministerio del Interior. Para sacar tu DNI usa [https://www.citapreviadnie.es](https://www.citapreviadnie.es).

## Demo en vivo

🔗 **https://cita-dni-rediseno.vercel.app/**

Pruebas relevantes para evaluar la demo:

- **Reserva completa:** desde la portada → Solicitar cita → completar los siete pasos. Al final verás un justificante con localizador, evento `.ics` descargable, recordatorios programados y un enlace visible de cancelación de un clic.
- **Mi cita (cita demo siempre disponible):** [/mi-cita?loc=DNI-7K9F2A](/mi-cita?loc=DNI-7K9F2A)
- **Cancelación desde Mi cita:** botón "Anular cita" — funciona sin token, basta con el localizador.
- **Cancelación de un clic desde SMS (simulado):** desde `/cita/hecha` después de reservar, hay una caja "modo demo" con el enlace que iría dentro del SMS de las 24 horas.

## El problema que ataca

El portal real funciona, pero acumula años de fricción innecesaria. Estos son los seis puntos más visibles, y lo que cambia en este rediseño:

| Problema en el portal real | Solución en este rediseño |
|---|---|
| Para anular una cita, tienes que repetir toda la verificación de identidad | Token HMAC firmado en el SMS · cancelación de un clic. Y desde Mi Cita basta el localizador |
| El calendario no muestra disponibilidad antes de elegir día | Heatmap mensual por color · horarios visibles en columna lateral |
| Si no hay hueco, te toca refrescar a mano | Lista de espera por proximidad |
| Datos personales pedidos varias veces sin aviso | Una sola autenticación, persistida en sessionStorage durante el flujo |
| No hay recordatorio efectivo cerca de la cita | Recordatorios escalonados (7 días / 24 horas / 2 horas) anunciados explícitamente |
| El email de confirmación no incluye evento de calendario | `.ics` descargable con alarmas a 24h y 2h |
| Mobile como acceso secundario | Diseño responsive desde la primera iteración |

Lo que se **mantiene** es la fricción legítima: validar que eres tú antes de reservar, vía datos del DNI, DNIe con lector, o código de denuncia.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS**
- **Zod** — validación de formularios
- **HMAC-SHA256** (`node:crypto`) — tokens de cancelación firmados
- **In-memory store** con patrón `globalThis` — citas en `src/lib/store.ts`. No es producible; ver "Lo que falta".

Sin dependencias externas más allá de las anteriores. El bundle es deliberadamente pequeño.

## Instalar y ejecutar

```bash
npm install   # o pnpm/yarn
npm run dev
# http://localhost:3000
```

Sin variables de entorno obligatorias. Para usar un secreto distinto al firmar tokens HMAC:

```bash
CITA_SIGNING_SECRET=tu-secreto-largo npm run dev
```

## Estructura del proyecto

```
src/
├─ app/
│  ├─ page.tsx                  Landing
│  ├─ cita/
│  │  ├─ layout.tsx             WizardProvider + Stepper
│  │  ├─ verificacion/page.tsx  Paso 1 — auth (DNI / DNIe / denuncia)
│  │  ├─ oficina/page.tsx       Paso 2 — provincia + oficina
│  │  ├─ tramite/page.tsx       Paso 3 — DNI/Pasaporte/ambos + checklist
│  │  ├─ fecha/page.tsx         Paso 4 — calendario heatmap + huecos
│  │  ├─ contacto/page.tsx      Paso 5 — email/SMS + compromiso explícito
│  │  ├─ confirmar/page.tsx     Paso 6 — revisar y reservar
│  │  └─ hecha/page.tsx         Paso 7 — justificante + .ics + recordatorios
│  ├─ mi-cita/page.tsx          Consultar/gestionar cita por localizador
│  ├─ anular/page.tsx           Cancelación de un clic (token o localizador)
│  └─ api/
│     └─ citas/
│        ├─ route.ts            POST — reservar (devuelve localizador + cancelToken)
│        └─ cancelar/route.ts   GET/POST — anular (acepta token o localizador)
├─ components/
│  ├─ Chrome.tsx                Header oficial + Footer
│  ├─ Stepper.tsx               Sidebar desktop + barra móvil
│  ├─ WizardNav.tsx             Navegación atrás/continuar
│  ├─ Icon.tsx                  Iconos SVG monoline
│  ├─ CalendarButton.tsx        Descarga .ics — client component
│  ├─ PrintButton.tsx           window.print() para guardar como PDF
│  └─ ui/                       Button, Input, Field, Pill
└─ lib/
   ├─ data.ts                   Catálogos (provincias, oficinas, servicios, docs)
   ├─ types.ts                  Tipos de dominio
   ├─ calendar.ts               buildMonth / buildSlots / fmtFecha
   ├─ ics.ts                    Generación RFC5545 de .ics con VALARMs
   ├─ validation.ts             Esquemas Zod (auth y contacto)
   ├─ tokens.ts                 makeCancelToken / verifyCancelToken (HMAC-SHA256)
   ├─ store.ts                  In-memory store (globalThis) + cita-demo seed
   └─ wizard-store.tsx          Context + sessionStorage del wizard
```

## Decisiones de diseño relevantes

### Fricción legítima vs accidental

| Fricción | Tipo | Decisión |
|---|---|---|
| Verificar identidad antes de reservar | ✅ Legítima | Se mantiene · 3 vías: datos DNI, DNIe, código de denuncia |
| Re-verificar para cancelar | ❌ Accidental | Se elimina · token HMAC en SMS, o localizador desde Mi Cita |
| Sin disponibilidad visible antes de elegir día | ❌ Accidental | Heatmap mensual por color + lista de espera |
| Sin recordatorios | ❌ Accidental | Recordatorios a 7d / 24h / 2h |
| Datos personales duplicados en varios pasos | ❌ Accidental | Una sola autenticación, persistida en sessionStorage |
| Sin evento de calendario en el email | ❌ Accidental | `.ics` con VALARMs incluidas |

### Estética

- **Paleta:** `#0b3d91` (navy) / `#082c69` (dark) / `#e6ecf6` (light) · fondo `#fafaf7`
- **Tipografía:** Inter (sans) + Source Serif 4 (titulares)
- **Tono:** institucional/oficial, no startup. Microcopy sobrio.

## Lo que NO está hecho — y por qué

El demo no es un sustituto del portal real, ni pretende serlo. Para producción haría falta:

- **Base de datos real** (Postgres o similar). Ahora todo vive en memoria del servidor; en serverless las citas reservadas duran sólo mientras el container esté vivo. La cita demo `DNI-7K9F2A` se reinyecta siempre porque el seed corre al cargar el módulo.
- **Auth real con [Cl@ve](https://clave.gob.es)** y validación contra el padrón. Aquí los datos del DNI no se comprueban contra nada.
- **Pasarela SMS** del contrato marco del Estado. Aquí los SMS se loguean en `console.log` del servidor.
- **Pasarela de pago** de la tasa.
- **Accesibilidad auditada** (axe + NVDA/VoiceOver, WCAG 2.1 AA).
- **i18n** real (catalán, euskera, gallego, inglés).
- **Tests E2E** con Playwright.
- **Observabilidad** (Sentry, métricas de embudo).
- **Capacidad para picos** (lunes 9:00 cuando se abre el cupo).

Esto es trabajo serio que no se puede hacer en un fin de semana, y requiere coordinación con sistemas heredados, *procurement* público y equipos de seguridad. Ese trabajo es real y no se debe minimizar. Pero **el frontend ya no es el cuello de botella** — y eso cambia la conversación sobre los plazos y los presupuestos del resto.

## Para administraciones públicas

Si trabajas en un equipo digital de la administración —estatal, autonómica o local— y este rediseño te resulta útil como referencia para conversaciones internas, úsalo libremente. La licencia es MIT.

Si lo coges, lo adaptas a tu servicio y lo pones en producción, me lo cuentas y le hago un post.

## Licencia

[MIT](./LICENSE). Úsalo, modifícalo, publícalo.
