// Dati strutturali e nomi propri, identici in ogni lingua: numeri di
// contatto, coordinate, percorsi immagine, chiavi icona, percorsi di
// navigazione. Nessuna prosa qui - il testo traducibile vive in
// `content.it.ts` / `content.en.ts`. Vedi CLAUDE.md § Multilingua.

// `name` e `fullName` sono il marchio: non si traducono, come il nome di
// un'attività reale non cambia da una lingua all'altra.
export const siteConfigShared = {
  name: "Cuore della Città",
  fullName: 'Dimora "Cuore della Città"',
  phoneDisplay: "+39 351 496 4713",
  phoneHref: "+393514964713",
  whatsappHref: "393514964713",
  // Email reale, confermata dalla proprietaria il 5 agosto 2026.
  email: "info@dimoracuoredellacitta.it",
  instagramUrl: "https://www.instagram.com/dimoracuoredellacitta",
  addressLine: "Via Panfilo Scudieri, 1, 67039 Sulmona AQ",
  // Codici di legge (nazionale e regionale): vanno mostrati su ogni pagina e
  // non si traducono. Nel CIR dopo "CVP" c'è la lettera O, non uno zero.
  cin: "IT066098C2AFGIJ8QS",
  cir: "066098CVPO191",
} as const;

// Stesso indirizzo di `siteConfigShared.addressLine`, scomposto nei campi
// richiesti da `PostalAddress` (dati strutturati, `structuredData.ts`). Se
// cambia l'indirizzo va aggiornato in entrambi i punti.
export const addressParts = {
  streetAddress: "Via Panfilo Scudieri, 1",
  postalCode: "67039",
  addressLocality: "Sulmona",
  addressRegion: "AQ",
  addressCountry: "IT",
} as const;

// Coordinate del segnaposto del profilo Google Business della struttura
// (lette dall'URL della scheda su Google Maps, 4 novembre 2026): sostituiscono
// la stima di via ottenuta in precedenza via Nominatim, ~30 m più in là.
export const propertyCoordinates = {
  latitude: 42.0508673,
  longitude: 13.9236486,
} as const;

// Identificativo (CID, decimale) della scheda "Dimora “Cuore della Città”" su
// Google Maps: è la parte `0x...:0x...` dell'URL della scheda, seconda metà,
// convertita da esadecimale. Serve a mappa incorporata, link alla scheda e
// dati strutturati.
export const googleBusinessCid = "16907975963333788783";

// Fatti sulla struttura non ancora esposti come testo altrove (solo per i
// dati strutturati). `numberOfRooms` e `petsAllowed` rispecchiano voci di
// `amenitiesPage` e vanno aggiornati insieme a quelle se cambiano;
// `checkinTime`/`checkoutTime` rispecchiano la FAQ sugli orari.
export const propertyFacts = {
  numberOfRooms: 2,
  petsAllowed: false,
  checkinTime: "15:00",
  checkoutTime: "10:00",
} as const;

// Dominio di produzione: serve a `metadataBase`, alla sitemap e agli URL
// assoluti di Open Graph, che non accettano percorsi relativi. Confermato
// dalla proprietaria il 30 luglio 2026 (non ancora acquistato/pubblicato al
// momento della conferma, vedi TODO 8 in HANDOFF.md) - diverso dal
// placeholder usato finora (era "cuoredellacitta.it", senza "dimora").
export const siteUrl = "https://www.dimoracuoredellacitta.it";

// Interruttore temporaneo per la bozza mostrata al cliente: quando false,
// la nav espone solo la Homepage (in entrambe le lingue) e le altre route
// reindirizzano alla home della lingua corrente. Rimettere a true per
// riattivare tutte le pagine.
export const showFullNav = true;

// Percorsi neutri (senza prefisso di lingua) e id stabile per ogni voce di
// nav: le etichette tradotte vivono in `content.it.ts`/`content.en.ts`
// (`navLabels`), `getContent()` le ricompone in `navLinks`.
export const navRoutes = [
  { id: "home", href: "/" },
  { id: "laDimora", href: "/la-dimora" },
  { id: "galleria", href: "/galleria" },
  { id: "comfort", href: "/servizi-comfort" },
  { id: "posizione", href: "/posizione" },
  { id: "partner", href: "/partner" },
] as const;

// Pagine legali: fuori dalla nav, raggiungibili dal Footer.
export const legalRoutes = [
  { id: "privacy", href: "/privacy-policy" },
  { id: "cookie", href: "/cookie-policy" },
] as const;
export type LegalPageId = (typeof legalRoutes)[number]["id"];

// Titolare del trattamento. Con un campo `undefined` le pagine legali
// mostrano un segnaposto evidenziato. Il codice fiscale non va pubblicato.
export const dataController: { name: string | undefined; postalAddress: string | undefined; email: string } = {
  name: "Domenico Giovannucci",
  postalAddress: siteConfigShared.addressLine,
  email: siteConfigShared.email,
};

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  links?: { label: string; href: string }[];
  showController?: boolean;
};

export type LegalPage = {
  title: string;
  metaDescription: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export type NavRouteId = (typeof navRoutes)[number]["id"];

// Foto reale della camera, fornita dalla proprietaria il 5 agosto 2026
// (originale WhatsApp 1351×760, ingrandita ×4 con Real-ESRGAN AI upscaling —
// vedi CLAUDE.md § Placeholder immagini per il dettaglio del processo).
export const heroImageSrc: string | undefined = "/images/hero.webp";

// Pannello "posizione" della home (secondo pannello dello scroll orizzontale
// desktop). WebP q92: con `images.unoptimized` il browser riceve esattamente
// questo file, quindi il formato lo scegliamo noi.
export const positionImageSrc: string | undefined =
  "/images/sulmona-piazza-garibaldi-tramonto.webp";

// Pannello "La Nostra Storia" della home (`HomeIntro`, primo pannello dello
// scroll orizzontale). Riusa lo stesso file già presente nella Galleria
// (il portone d'ingresso della Dimora) invece di duplicare l'asset.
export const homeIntroImageSrc: string | undefined =
  "/images/gallery/sulmona-dimora-portone-ingresso.webp";

// Terzo pannello dello scroll orizzontale della home. L'immagine fa da fondo
// alla colonna editoriale: se è undefined resta il pieno `bg-ink`.
export const faqImageSrc: string | undefined = "/images/statua-di-ovidio.jpg";

export type AmenityIcon =
  | "bed-double"
  | "baby"
  | "shirt"
  | "utensils"
  | "coffee"
  | "air-vent"
  | "wifi"
  | "wand-sparkles"
  | "clock"
  | "calendar-days"
  | "square-parking"
  | "luggage"
  | "cigarette-off"
  | "paw-print"
  | "utensils-crossed"
  | "moon";

export type AmenityItem = {
  icon: AmenityIcon;
  title: string;
  description: string;
};

export type AmenityGroup = {
  title: string;
  items: AmenityItem[];
};

// Fasce di sconto fisse: tre percentuali più un gruppo "omaggi" (prodotti
// offerti gratuitamente, senza percentuale). L'ordine di questo array è
// l'ordine in cui le fasce compaiono nella sezione Partner - aggiungerne una
// nuova significa aggiungere un id qui e la relativa etichetta in
// `partnerTierLabels` (`content.it.ts`/`content.en.ts`). "info" non è una
// fascia di sconto ma una sezione a parte (ufficio turistico, taxi): servizi
// utili all'ospite, senza condizioni economiche, sempre in fondo.
export const partnerTierIds = ["10", "15", "20", "gift", "info"] as const;
export type PartnerTierId = (typeof partnerTierIds)[number];

export type Partner = {
  // Nome proprio dell'attività: non si traduce, stessa logica di `name`/
  // `fullName` qui sopra.
  name: string;
  // Categoria e descrizione sono prosa (si leggono, non sono un dato
  // strutturale) e vivono per lingua in `content.it.ts`/`content.en.ts`
  // insieme al resto dell'array `partners` - questo tipo resta qui solo
  // perché condiviso dai due moduli.
  category: string;
  // Quale fascia di sconto mostra questo partner: la sezione raggruppa le
  // card per fascia, l'etichetta ("20% di sconto") non si ripete più su
  // ogni singola card.
  tier: PartnerTierId;
  // Cosa offre l'attività e a cosa si applica lo sconto/omaggio.
  description: string;
  // Se assente, la cella mostra un segnaposto testuale ("Logo in arrivo"),
  // non un'immagine finta: un logo è un'identità visiva altrui, diversamente
  // da una foto della struttura non ha senso simularlo con un placeholder
  // grafico. Stessa filosofia di `faqs[].answer` ("Risposta in arrivo.").
  // Path condiviso (non per lingua): un'immagine non si traduce.
  logoSrc?: string;
  logoAlt?: string;
  // Se presente, l'intera scheda diventa un link verso il sito/social del
  // partner; se assente resta statica. Condiviso: stesso URL in ogni lingua.
  websiteUrl?: string;
};

// Miniatura (720px) per la griglia della galleria: stesso nome file, nella
// sottocartella `thumbs`. L'originale si scarica solo aprendo la foto. Ogni
// nuova foto in `gallery/` ha bisogno della sua miniatura.
export function galleryThumbSrc(src: string): string {
  return src.replace("/images/gallery/", "/images/gallery/thumbs/");
}

export type GalleryImage = {
  src?: string;
  alt: string;
  // Dimensioni reali del file: servono al layout a cascata (CSS columns)
  // per riservare l'altezza corretta di ogni card prima che l'immagine
  // finisca di caricare, evitando che il testo sotto salti in su (CLS).
  width: number;
  height: number;
};

export type PageHero = {
  // Riga sotto il wordmark: prende il posto del claim della home.
  claim: string;
  // Omesso = la Hero usa i propri default, cioè `heroImageSrc` (la foto della
  // camera) con l'alt che la descrive. Non è un segnaposto: è una foto vera,
  // solo non dedicata alla sezione.
  imageSrc?: string;
  imageAlt?: string;
};

export type PointOfInterest = {
  name: string;
  distance: string;
  description?: string;
};

export type Faq = {
  question: string;
  answer?: string;
};
