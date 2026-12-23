import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { getContent } from "@/lib/content";
import { buildOpenGraph } from "@/lib/seo";

const { legalPages, ui } = getContent("it");
const { title, metaDescription: description } = legalPages.cookie;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cookie-policy", languages: { "it-IT": "/cookie-policy", "en-US": "/en/cookie-policy", "x-default": "/cookie-policy" } },
  openGraph: buildOpenGraph({
    locale: "it",
    path: "/cookie-policy",
    title: `${title} | Cuore della Città`,
    description,
    image: { src: "/opengraph-image.jpg", alt: ui.heroDefaultImageAlt },
  }),
};

export default function CookiePolicyPage() {
  return <LegalDocument locale="it" page="cookie" />;
}
