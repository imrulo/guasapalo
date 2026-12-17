# GUASAPALO

Revista para adultos sobre amor y deseo a distancia en [guasapalo.com](https://guasapalo.com).

El buzón recibe preguntas y colaboraciones por WhatsApp. Cualquier publicación requiere permiso expreso.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · `next dev --turbopack`

## 1. Pegar WhatsApp en `.env.local`

El contacto predeterminado coincide con rulo.digital. Para cambiarlo, usa solo dígitos internacionales en .env.local.

```bash
cp .env.example .env.local
```

```bash
NEXT_PUBLIC_GUASAPALO_WHATSAPP=381631446514
```

Los botones de contacto usan `lib/site.ts`. Las invitaciones y los enlaces para compartir dejan libre el destinatario. La variable anterior `NEXT_PUBLIC_WHATSAPP` se ignora para evitar que un entorno antiguo recupere el teléfono retirado.

Mensaje por defecto:

```text
Hola, Rulo. Te escribo desde Guasapalo.
```

## 2. Correr en local

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El script usa Turbopack.

Para validar el lock, build y conversión a WhatsApp sin mensajes reales, ver el [kit de noviembre](docs/kit-next-noviembre.md).

## 3. Deploy en Vercel

1. Sube el repo a GitHub / GitLab / Bitbucket.
2. En [vercel.com](https://vercel.com) → Add New Project → importa el repo.
3. Framework: Next.js (lo detecta solo; hay un `vercel.json` mínimo).
4. Configura `NEXT_PUBLIC_GUASAPALO_WHATSAPP` solo si quieres sustituir el contacto predeterminado.
5. Deploy. Anota la URL `*.vercel.app`.
6. En el proyecto: Settings → Domains → agrega `guasapalo.com` y `www.guasapalo.com`. Vercel te dirá los records exactos (A / ALIAS / CNAME).

Cada vez que cambies el número, actualiza la env en Vercel y vuelve a desplegar: `NEXT_PUBLIC_` se incrusta en el build.

## 4. DNS en Cloudflare

El dominio se queda en Cloudflare. El sitio se sirve en Vercel. No hace falta un Worker.

1. Cuenta Cloudflare → Add a domain → `guasapalo.com`.
2. Cambia los nameservers del registrador a los que Cloudflare te dé. Espera a que propague.
3. SSL/TLS → **Full (strict)**. HTTPS always / Always Use HTTPS: on.
4. Redirect `www` → apex: Redirect Rules (o Page Rule) `www.guasapalo.com/*` → `https://guasapalo.com/$1`. En Vercel, marca `guasapalo.com` como dominio primario y `www` como redirect.
5. Records (copia los del panel de Vercel; no inventes IPs):

   | Tipo  | Nombre | Contenido              | Proxy                         |
   | ----- | ------ | ---------------------- | ----------------------------- |
   | A     | `@`    | IP que dé Vercel       | DNS only (gris) si hay duda   |
   | CNAME | `www`  | `cname.vercel-dns.com` | DNS only (gris) si hay duda   |

   **Proxy naranja (nube) solo si no rompe el SSL de Vercel.** Si el certificado falla, el sitio da error 525/526 o “too many redirects”: pasa apex y `www` a **DNS only** y deja SSL en Full (strict). No pongas Flexible.

6. No montes Workers, WAF custom ni Page Rules de cache agresivo sobre HTML de Next.js. El cache de assets lo resuelve Vercel.

## Páginas

| Ruta          | Qué es                                      |
| ------------- | ------------------------------------------- |
| `/` | Historias, planes y debate |
| `/buzon` | Preguntas y colaboraciones |
| `/guias`      | Índice de guías públicas                    |
| `/guias/[slug]`, `/mujeres/[slug]` | Historias |
| `/faq`        | Preguntas                                   |
| `/aviso`      | No es terapia, +18, confidencialidad        |
| `/privacidad` | WhatsApp, no vendemos listas, cookies mínimas |

## Marca (color)

Noche + calor + control. No es sitio rojo de webcam.

- Fondo `#140E0C` / `#1A1410`
- Superficie `#211A16`
- Texto `#F4EDE4` · secundario `#C4B6A8`
- Vino `#8E2F33` · ámbar `#C9842A` · líneas `#3A2F28`

Tipografía: Fraunces (display) + Outfit (cuerpo).

## Qué no hay a propósito

- Formularios de email
- PDF descargable
- Calendario embebido
- Tracking de mentira (hay un `TODO` en `app/layout.tsx` para Pixel/GA4)

## Estructura

```text
app/            páginas, SEO, sitemap, robots
components/     navegación, historias, planes, FAQ
lib/site.ts     WhatsApp, metadata, JSON-LD
lib/guides.ts   guías públicas
lib/faq.ts      preguntas
public/arte/    imágenes de la revista
```
