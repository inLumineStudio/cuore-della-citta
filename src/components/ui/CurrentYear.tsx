"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getCurrentYear = () => new Date().getFullYear();

type CurrentYearProps = {
  buildYear: number;
};

// Le pagine sono statiche: l'HTML contiene l'anno della pubblicazione, il
// browser lo sostituisce con quello corrente. Non usare `revalidate` per
// questo: vedi CLAUDE.md § Convenzioni di sviluppo.
export function CurrentYear({ buildYear }: CurrentYearProps) {
  return useSyncExternalStore(subscribe, getCurrentYear, () => buildYear);
}
