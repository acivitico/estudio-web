import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locales } from "@/i18n/config";
import { localizedPath, pages } from "@/lib/seo";

// Cada página en cada idioma, con sus alternativas. La raíz "/" no va:
// solo redirige según el idioma del navegador.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${site.url}${p}`;

  return pages.flatMap((path) =>
    locales.map((lang) => ({
      url: url(localizedPath(lang, path)),
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, url(localizedPath(l, path))]),
        ),
      },
    })),
  );
}
