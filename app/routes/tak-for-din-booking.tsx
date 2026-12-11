import type { Route } from "./+types/tak-for-din-booking";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, getSiteUrl, localeUrl } from "~/lib/seo";
import { localeFromPath, localizedHref, OG_LOCALE, type Locale } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const COPY: Record<"da" | "en" | "sv", {
  heroEyebrow: string;
  heroLine1: string;
  heroLine2: string;
  heroBody: string;
  prepPre: string;
  prepLink: string;
  prepPost: string;
  questions: string;
  address: string;
}> = {
  da: {
    heroEyebrow: "Booking · Bekræftelse",
    heroLine1: "Tak for din",
    heroLine2: "booking.",
    heroBody:
      "Tak fordi du har booket en tid hos Kirurgisk klinik Brabrand. Vi glæder os til at tage imod dig og din familie.",
    prepPre: "For at du kan møde velforberedt op, anbefaler vi, at du læser afsnittet ",
    prepLink: "Forberedelse før omskæring",
    prepPost: " på vores hjemmeside inden din tid.",
    questions: "Har du spørgsmål inden da, er du altid velkommen til at kontakte os:",
    address: "Gudrunsvej 7, 8220 Brabrand",
  },
  en: {
    heroEyebrow: "Booking · Confirmation",
    heroLine1: "Thank you for your",
    heroLine2: "booking.",
    heroBody:
      "Thank you for booking an appointment at Kirurgisk klinik Brabrand. We look forward to welcoming you and your family.",
    prepPre: "So that you can arrive well prepared, we recommend reading the section ",
    prepLink: "Preparation before circumcision",
    prepPost: " on our website before your appointment.",
    questions: "If you have any questions beforehand, you are always welcome to contact us:",
    address: "Gudrunsvej 7, 8220 Brabrand",
  },
  sv: {
    heroEyebrow: "Bokning · Bekräftelse",
    heroLine1: "Tack för din",
    heroLine2: "bokning.",
    heroBody:
      "Tack för att du har bokat en tid hos Kirurgisk klinik Brabrand. Vi ser fram emot att ta emot dig och din familj.",
    prepPre: "För att du ska kunna komma välförberedd rekommenderar vi att du läser avsnittet ",
    prepLink: "Förberedelse före omskärelse",
    prepPost: " på vår webbplats innan din tid.",
    questions: "Har du frågor dessförinnan är du alltid välkommen att kontakta oss:",
    address: "Gudrunsvej 7, 8220 Brabrand",
  },
};

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  return { siteUrl };
}

const META = {
  da: {
    title: "Tak for din booking | Kirurgisk klinik Brabrand",
    description:
      "Tak fordi du har booket en tid hos Kirurgisk klinik Brabrand. Vi glæder os til at tage imod dig og din familie.",
  },
  en: {
    title: "Thank you for your booking | Kirurgisk klinik Brabrand",
    description:
      "Thank you for booking an appointment at Kirurgisk klinik Brabrand. We look forward to welcoming you and your family.",
  },
  sv: {
    title: "Tack för din bokning | Kirurgisk klinik Brabrand",
    description:
      "Tack för att du har bokat en tid hos Kirurgisk klinik Brabrand. Vi ser fram emot att ta emot dig och din familj.",
  },
} as const;

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/tak-for-din-booking");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";
  const pageUrl = localeUrl(siteUrl, "/tak-for-din-booking", locale);

  return [
    ...buildMeta({
      title: m.title,
      description: m.description,
      url: pageUrl,
      siteName,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
      noindex: true,
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks(siteUrl, "/tak-for-din-booking"),
  ];
}

export default function TakForDinBooking({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";
  const locale: Locale = localeFromPath(useLocation().pathname);
  const t = COPY[locale] ?? COPY.da;

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.heroEyebrow}
          headline={
            <>
              <AnimatedWords
                as="span"
                text={t.heroLine1}
                className="block"
                delay={0.1}
              />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroLine2}
                  className="font-display italic font-light"
                  delay={0.25}
                />
                <HandDrawnUnderline
                  className="absolute left-0 right-0 -bottom-1 w-full h-3"
                  delay={1.0}
                />
              </span>
            </>
          }
          body={t.heroBody}
        />

        <ContentSection bg="white" narrow>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
          >
            {t.prepPre}
            <Link
              to={localizedHref("/forberedelse-foer-indgrebet", locale)}
              className="animated-link text-[color:var(--color-ink)] font-medium"
            >
              {t.prepLink}
            </Link>
            {t.prepPost}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="mt-6 text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
          >
            {t.questions}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}
            className="mt-6 space-y-3 text-[17px] text-[color:var(--color-ink)]"
          >
            <li className="flex items-center gap-3">
              <span aria-hidden>✉️</span>
              <a
                href="mailto:info@cityvestklinik.dk"
                className="animated-link font-medium"
              >
                info@cityvestklinik.dk
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden>📍</span>
              <span>{t.address}</span>
            </li>
          </motion.ul>
        </ContentSection>
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
