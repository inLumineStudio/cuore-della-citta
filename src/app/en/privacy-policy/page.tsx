import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { getContent } from "@/lib/content";
import { buildOpenGraph } from "@/lib/seo";

const { legalPages, ui } = getContent("en");
const { title, metaDescription: description } = legalPages.privacy;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/privacy-policy", languages: { "it-IT": "/privacy-policy", "en-US": "/en/privacy-policy", "x-default": "/privacy-policy" } },
  openGraph: buildOpenGraph({
    locale: "en",
    path: "/privacy-policy",
    title: `${title} | Cuore della Città`,
    description,
    image: { src: "/opengraph-image.jpg", alt: ui.heroDefaultImageAlt },
  }),
};

export default function PrivacyPolicyPage() {
  return <LegalDocument locale="en" page="privacy" />;
}
