import type { MetadataRoute } from "next";
import { legalRoutes, navRoutes, showFullNav, siteUrl } from "@/lib/content.shared";
import { localizeHref, locales } from "@/lib/i18n";

// Con `showFullNav = false` le altre route reindirizzano alla home (in
// entrambe le lingue): elencarle nella sitemap significherebbe segnalare a
// Google pagine che rimandano altrove. Finché la bozza è così, la sitemap
// contiene solo le due home.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = showFullNav ? navRoutes : navRoutes.filter((route) => route.id === "home");
  const routes = [
    ...pages.map((route) => ({ href: route.href, priority: route.id === "home" ? 1 : 0.7 })),
    ...legalRoutes.map((route) => ({ href: route.href, priority: 0.3 })),
  ];

  return routes.flatMap((route) => {
    // "x-default" segnala ai motori di ricerca quale versione servire a chi
    // non corrisponde a nessuna lingua elencata: punta all'italiano, la
    // lingua di default del sito (nessun prefisso nell'URL).
    const languages = {
      ...Object.fromEntries(
        locales.map((locale) => [
          locale === "it" ? "it-IT" : "en-US",
          new URL(localizeHref(route.href, locale), siteUrl).toString(),
        ])
      ),
      "x-default": new URL(localizeHref(route.href, "it"), siteUrl).toString(),
    };

    return locales.map((locale) => ({
      url: new URL(localizeHref(route.href, locale), siteUrl).toString(),
      changeFrequency: "monthly" as const,
      priority: route.priority,
      alternates: { languages },
    }));
  });
}
