import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { getContent } from "@/lib/content";
import { buildOpenGraph } from "@/lib/seo";

const { legalPages, ui } = getContent("en");
const { title, metaDescription: description } = legalPages.cookie;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/cookie-policy", languages: { "it-IT": "/cookie-policy", "en-US": "/en/cookie-policy", "x-default": "/cookie-policy" } },
  openGraph: buildOpenGraph({
    locale: "en",
    path: "/cookie-policy",
    title: `${title} | Cuore della Città`,
    description,
    image: { src: "/opengraph-image.jpg", alt: ui.heroDefaultImageAlt },
  }),
};

export default function CookiePolicyPage() {
  return <LegalDocument locale="en" page="cookie" />;
}
