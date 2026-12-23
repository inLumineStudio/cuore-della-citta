"use client";

import { useState } from "react";
import Link from "next/link";

type MapEmbedProps = {
  src: string;
  title: string;
  notice: string;
  buttonLabel: string;
  policyHref: string;
  policyLabel: string;
};

// L'iframe di Google parte solo dopo il clic: è il consenso, e finché non c'è
// il sito non ha bisogno di un banner cookie. La scelta non viene salvata.
export function MapEmbed({ src, title, notice, buttonLabel, policyHref, policyLabel }: MapEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  if (isLoaded) {
    return <iframe src={src} title={title} referrerPolicy="no-referrer-when-downgrade" className="h-full w-full border-0" />;
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 border border-stone-light bg-cream-soft p-6 text-center">
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">{notice}</p>
      <button
        type="button"
        onClick={() => setIsLoaded(true)}
        className="cursor-pointer rounded-sm bg-terracotta px-5 py-3 text-sm font-semibold tracking-wide text-cream uppercase transition-colors hover:bg-terracotta-dark"
      >
        {buttonLabel}
      </button>
      <Link href={policyHref} className="text-xs text-ink-soft underline underline-offset-4 hover:text-terracotta">
        {policyLabel}
      </Link>
    </div>
  );
}
