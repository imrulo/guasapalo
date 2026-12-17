import { captions, type Artwork } from "./art";
import type { Metadata } from "next";

export const WHATSAPP_FALLBACK = "381631446514";

export const site = {
  name: "GUASAPALO",
  shortName: "Guasapalo",
  url: "https://guasapalo.com",
  locale: "es",
  tagline: "Lejos de tus manos. Cerca de tus ganas.",
  description:
    "Historias, juegos y citas para parejas adultas que se quieren y se desean a distancia.",
  age: "+18",
} as const;

export const waMessages = {
  default: "Hola, Rulo. Te escribo desde Guasapalo.",
} as const;

export function whatsappDigits(): string {
  const raw = process.env.NEXT_PUBLIC_GUASAPALO_WHATSAPP ?? WHATSAPP_FALLBACK;
  return raw.replace(/\D/g, "") || WHATSAPP_FALLBACK;
}

export function waUrl(message: string = waMessages.default): string {
  return `https://wa.me/${whatsappDigits()}?text=${encodeURIComponent(message)}`;
}

export function pageMeta({
  title,
  description,
  path,
  art = "portada",
}: {
  title: string;
  description: string;
  path: string;
  art?: Artwork;
}): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type:
        path.startsWith("/guias/") || path.startsWith("/mujeres/")
          ? "article"
          : "website",
      title,
      description,
      url,
      siteName: site.name,
      locale: "es_ES",
      images: [
        {
          url: "/arte/" + art + ".webp",
          width: 1200,
          height: 675,
          alt: captions[art],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/arte/" + art + ".webp"],
    },
  };
}

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "es",
  };
}
