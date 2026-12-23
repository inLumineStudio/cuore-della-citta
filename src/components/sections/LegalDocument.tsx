import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getContent, type LegalPageId } from "@/lib/content";
import { localizeHref, type Locale } from "@/lib/i18n";

type LegalDocumentProps = {
  locale: Locale;
  page: LegalPageId;
};

const linkClassName = "text-terracotta underline underline-offset-4 transition-colors hover:text-terracotta-dark";

export function LegalDocument({ locale, page }: LegalDocumentProps) {
  const { legalPages, dataController, phoneDisplay, ui } = getContent(locale);
  const document = legalPages[page];
  const controller = [
    { label: ui.controllerNameLabel, value: dataController.name, missing: ui.controllerNameMissing },
    { label: ui.controllerAddressLabel, value: dataController.postalAddress, missing: ui.controllerAddressMissing },
    { label: ui.controllerEmailLabel, value: dataController.email, missing: "" },
    { label: ui.controllerPhoneLabel, value: phoneDisplay, missing: "" },
  ];

  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col gap-12">
          <header className="flex flex-col gap-4">
            <h1 className="font-display text-4xl leading-[1.1] text-ink sm:text-5xl">{document.title}</h1>
            <p className="leading-relaxed text-ink-soft">{document.intro}</p>
            <p className="text-sm text-stone">{document.updated}</p>
          </header>

          {document.sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <h2 className="font-display text-2xl text-ink sm:text-3xl">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-ink-soft">
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-ink-soft">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.showController && (
                <dl className="flex flex-col gap-2 text-ink-soft">
                  {controller.map(({ label, value, missing }) => (
                    <div key={label} className="flex flex-wrap gap-x-2">
                      <dt className="font-semibold text-ink">{label}:</dt>
                      <dd>{value ?? <mark className="bg-amber-soft px-1 font-semibold text-ink">{missing}</mark>}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {section.links && (
                <ul className="flex flex-col gap-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("/") ? (
                        <Link href={localizeHref(link.href, locale)} className={linkClassName}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
