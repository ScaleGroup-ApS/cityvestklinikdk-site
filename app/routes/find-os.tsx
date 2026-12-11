/**
 * /find-os — Location / "Find os" page.
 * Address, map, parking and transport for Kirurgisk klinik Brabrand (City Vest).
 */
import type { Route } from "./+types/find-os";
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { CtaBand } from "~/components/home/CtaBand";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, getSiteUrl, localeUrl } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;
const SITE_NAME = "Kirurgisk klinik Brabrand";

// Address, phone and email are byte-identical across languages — only the
// surrounding labels and prose localise.
const ADDRESS = "Gudrunsvej 7, 8220 Brabrand";
const PHONE = "20 76 35 16";
const EMAIL = "info@cityvestklinik.dk";

const COPY = {
  da: {
    heroEyebrow: "Find os · City Vest, Brabrand",
    heroLine1: "Sådan finder",
    heroLine2: "I os.",
    heroBody:
      "Klinikken ligger i City Vest i Brabrand ved Aarhus. Her finder I adresse, kort og praktisk information, så jeres besøg bliver så let som muligt.",
    factAddress: "Adresse",
    factArea: "Område",
    factPhone: "Telefon",
    factEmail: "E-mail",
    factHours: "Åbningstid",
    areaValue: "City Vest · Brabrand ved Aarhus",
    hoursValue: "Kun efter aftale — book online",
    transport:
      "Der er gode parkeringsmuligheder ved City Vest. Kommer I med offentlig transport, er der bus- og letbaneforbindelser til Brabrand og City Vest.",
    mapTitle: "Kort over Kirurgisk klinik Brabrand",
    metaTitle: "Find os | Kirurgisk klinik Brabrand",
    metaDescription:
      "Find vej til Kirurgisk klinik Brabrand på Gudrunsvej 7 i City Vest, Brabrand ved Aarhus. Se kort, parkering og transportmuligheder.",
  },
  en: {
    heroEyebrow: "Find us · City Vest, Brabrand",
    heroLine1: "How to find",
    heroLine2: "us.",
    heroBody:
      "The clinic is located in City Vest in Brabrand near Aarhus. Here you will find the address, map and practical information to make your visit as easy as possible.",
    factAddress: "Address",
    factArea: "Area",
    factPhone: "Phone",
    factEmail: "Email",
    factHours: "Opening hours",
    areaValue: "City Vest · Brabrand near Aarhus",
    hoursValue: "By appointment only — book online",
    transport:
      "There is good parking at City Vest. If you arrive by public transport, there are bus and light-rail connections to Brabrand and City Vest.",
    mapTitle: "Map of Kirurgisk klinik Brabrand",
    metaTitle: "Find us | Kirurgisk klinik Brabrand",
    metaDescription:
      "Find your way to Kirurgisk klinik Brabrand at Gudrunsvej 7 in City Vest, Brabrand near Aarhus. See the map, parking and transport options.",
  },
  sv: {
    heroEyebrow: "Hitta oss · City Vest, Brabrand",
    heroLine1: "Så hittar",
    heroLine2: "ni oss.",
    heroBody:
      "Kliniken ligger i City Vest i Brabrand vid Aarhus. Här hittar ni adress, karta och praktisk information, så att ert besök blir så enkelt som möjligt.",
    factAddress: "Adress",
    factArea: "Område",
    factPhone: "Telefon",
    factEmail: "E-post",
    factHours: "Öppettider",
    areaValue: "City Vest · Brabrand vid Aarhus",
    hoursValue: "Endast efter överenskommelse — boka online",
    transport:
      "Det finns goda parkeringsmöjligheter vid City Vest. Kommer ni med kollektivtrafik finns buss- och lättbaneförbindelser till Brabrand och City Vest.",
    mapTitle: "Karta över Kirurgisk klinik Brabrand",
    metaTitle: "Hitta oss | Kirurgisk klinik Brabrand",
    metaDescription:
      "Hitta vägen till Kirurgisk klinik Brabrand på Gudrunsvej 7 i City Vest, Brabrand vid Aarhus. Se karta, parkering och transportmöjligheter.",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  return { siteUrl };
}

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/find-os");
  const t = COPY[locale] ?? COPY.da;
  if (!loaderData) return [{ title: t.metaTitle }];
  const { siteUrl } = loaderData;
  const pageUrl = localeUrl(siteUrl, "/find-os", locale);
  return [
    ...buildMeta({
      title: t.metaTitle,
      description: t.metaDescription,
      url: pageUrl,
      siteName: SITE_NAME,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks(siteUrl, "/find-os"),
  ];
}

export default function FindOs({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const locale = localeFromPath(useLocation().pathname);
  const t = COPY[locale] ?? COPY.da;

  const facts: Array<{ kind: "address" | "area" | "phone" | "email" | "hours"; label: string; value: string }> = [
    { kind: "address", label: t.factAddress, value: ADDRESS },
    { kind: "area", label: t.factArea, value: t.areaValue },
    { kind: "phone", label: t.factPhone, value: PHONE },
    { kind: "email", label: t.factEmail, value: EMAIL },
    { kind: "hours", label: t.factHours, value: t.hoursValue },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={SITE_NAME} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.heroEyebrow}
          headline={
            <>
              <AnimatedWords as="span" text={t.heroLine1} className="block" delay={0.1} />
              <span className="relative inline-block">
                <AnimatedWords
                  as="span"
                  text={t.heroLine2}
                  className="font-display italic font-light"
                  delay={0.3}
                />
                <HandDrawnUnderline
                  className="absolute left-0 right-0 -bottom-1 w-full h-3"
                  delay={1.1}
                />
              </span>
            </>
          }
          body={t.heroBody}
        />

        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Facts */}
            <div className="lg:col-span-4">
              <dl className="space-y-6">
                {facts.map((f, i) => (
                  <motion.div
                    key={f.kind}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
                    className="border-b border-[color:var(--color-border)] pb-5"
                  >
                    <dt className="eyebrow mb-2">{f.label}</dt>
                    <dd className="text-[17px] text-[color:var(--color-ink)]">
                      {f.kind === "phone" ? (
                        <a href="tel:+4520763516" className="animated-link">
                          {f.value}
                        </a>
                      ) : f.kind === "email" ? (
                        <a href="mailto:info@cityvestklinik.dk" className="animated-link">
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </motion.div>
                ))}
              </dl>
              <p className="mt-8 text-[15px] leading-[1.8] text-[color:var(--color-text-muted)]">
                {t.transport}
              </p>
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:col-span-8"
            >
              <div className="card-elevated overflow-hidden">
                <iframe
                  title={t.mapTitle}
                  src="https://maps.google.com/maps?q=Gudrunsvej%207%2C%208220%20Brabrand&z=15&output=embed"
                  width="100%"
                  height="460"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </ContentSection>

        <ReviewsSlider />
        <CtaBand />
      </main>

      <Footer siteName={SITE_NAME} />
    </div>
  );
}
