import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

// Ruta de una página en un idioma. `path` va sin idioma: "" para el inicio,
// "/algo" para otras páginas.
export const localizedPath = (lang: Locale, path = "") => `/${lang}${path}`;

// canonical y hreflang de una página. Las URLs salen completas gracias a
// metadataBase (en el layout de [lang]).
// x-default: en el inicio es la raíz "/" (que redirige según el idioma del
// navegador); en el resto, la versión del idioma por defecto.
export function alternatesFor(lang: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localizedPath(l, path);
  languages["x-default"] = path === "" ? "/" : localizedPath(defaultLocale, path);

  return {
    canonical: localizedPath(lang, path),
    languages,
  };
}

// Páginas del sitio, sin idioma. Al sumar una página, agregarla acá
// para que entre en el sitemap.
export const pages = [""] as const;
