import type { Route } from "./+types/om-os";
import { motion } from "framer-motion";
import { useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { CtaBand } from "~/components/home/CtaBand";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { HandDrawnUnderline } from "~/components/motion/HandDrawnUnderline";
import { CountUp } from "~/components/motion/CountUp";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, getSiteUrl, localeUrl } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

// Numbers (years, counts) are identical across languages — only the labels
// localise. "1000+" / "100%" / "1995" never change.
const STAT_VALUES = ["1995", "1000+", "100%"] as const;

const COPY = {
  da: {
    heroEyebrow: "Om os · Kirurgisk klinik Brabrand",
    heroLine1: "Speciallæger med",
    heroLine2: "mange års erfaring.",
    sticker: "Est. 1995 · Brabrand ved Aarhus",
    statLabels: [
      "Kirurgisk Klinik Brabrand grundlagt",
      "Vellykkede indgreb udført",
      "Autoriserede speciallæger",
    ],
    // Paragraph 1 opens with the bold clinic name (a proper noun, never
    // translated); this is the prose that follows it.
    aboutP1Rest:
      " har rødder tilbage til 1995 og ligger i dag i City Vest i Brabrand ved Aarhus. Klinikken bemandes af autoriserede speciallæger med mange års erfaring inden for omskæring af spædbørn og drenge. Vi driver også en afdeling i Taastrup.",
    aboutP2:
      "Vi overholder Styrelsen for Patientsikkerheds vejledning om ikke-terapeutisk omskæring af drenge, og vores primære mål er at levere høj kvalitet af behandling, så forældre kan føle sig trygge ved at lade deres søn blive omskåret hos os.",
    aboutP3:
      "Vi lægger stor vægt på at give omfattende information til forældrene både før, under og efter indgrebet. Det har medført høj tilfredshed og en stærk anbefalingsrate fra familier, der har været i klinikken.",
    imgAlt: "Kirurgisk klinik Brabrand — klinikken indefra",
    metaTitle: "Om Kirurgisk klinik Brabrand | Erfarne læger i trygge rammer",
    metaDescription:
      "Mød teamet bag Kirurgisk klinik Brabrand: erfarne speciallæger med speciale i omskæring, i moderne og trygge rammer i City Vest ved Aarhus.",
  },
  en: {
    heroEyebrow: "About us · Kirurgisk klinik Brabrand",
    heroLine1: "Specialist doctors with",
    heroLine2: "many years of experience.",
    sticker: "Est. 1995 · Brabrand near Aarhus",
    statLabels: [
      "Kirurgisk Klinik Brabrand founded",
      "Successful procedures performed",
      "Licensed specialist doctors",
    ],
    aboutP1Rest:
      " has roots dating back to 1995 and is today located in City Vest in Brabrand near Aarhus. The clinic is staffed by licensed specialist doctors with many years of experience in the circumcision of infants and boys. We also operate a division in Taastrup.",
    aboutP2:
      "We comply with the Danish Patient Safety Authority's guidance on non-therapeutic circumcision of boys, and our primary aim is to deliver high-quality treatment, so that parents can feel reassured about having their son circumcised with us.",
    aboutP3:
      "We place great emphasis on providing comprehensive information to parents before, during and after the procedure. This has led to high satisfaction and a strong recommendation rate from families who have visited the clinic.",
    imgAlt: "Kirurgisk klinik Brabrand — inside the clinic",
    metaTitle: "About Kirurgisk klinik Brabrand | Experienced doctors in safe surroundings",
    metaDescription:
      "Meet the team behind Kirurgisk klinik Brabrand: experienced specialist doctors specialising in circumcision, in modern and safe surroundings in City Vest near Aarhus.",
  },
  sv: {
    heroEyebrow: "Om oss · Kirurgisk klinik Brabrand",
    heroLine1: "Specialläkare med",
    heroLine2: "många års erfarenhet.",
    sticker: "Est. 1995 · Brabrand vid Aarhus",
    statLabels: [
      "Kirurgisk Klinik Brabrand grundad",
      "Lyckade ingrepp utförda",
      "Legitimerade specialläkare",
    ],
    aboutP1Rest:
      " har rötter tillbaka till 1995 och ligger i dag i City Vest i Brabrand vid Aarhus. Kliniken bemannas av legitimerade specialläkare med många års erfarenhet inom omskärelse av spädbarn och pojkar. Vi driver även en avdelning i Taastrup.",
    aboutP2:
      "Vi följer danska patientsäkerhetsmyndighetens vägledning om icke-terapeutisk omskärelse av pojkar, och vårt primära mål är att leverera hög kvalitet i behandlingen, så att föräldrar kan känna sig trygga med att låta sin son bli omskuren hos oss.",
    aboutP3:
      "Vi lägger stor vikt vid att ge omfattande information till föräldrarna både före, under och efter ingreppet. Det har lett till hög tillfredsställelse och en stark rekommendationsgrad från familjer som har varit i kliniken.",
    imgAlt: "Kirurgisk klinik Brabrand — kliniken inifrån",
    metaTitle: "Om Kirurgisk klinik Brabrand | Erfarna läkare i trygga miljöer",
    metaDescription:
      "Möt teamet bakom Kirurgisk klinik Brabrand: erfarna specialläkare med inriktning på omskärelse, i moderna och trygga miljöer i City Vest vid Aarhus.",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  return { siteUrl };
}

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/om-os");
  const m = COPY[locale] ?? COPY.da;
  if (!loaderData) return [{ title: m.metaTitle }];
  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";
  const pageUrl = localeUrl(siteUrl, "/om-os", locale);
  return [
    ...buildMeta({
      title: m.metaTitle,
      description: m.metaDescription,
      url: pageUrl,
      siteName,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks(siteUrl, "/om-os"),
  ];
}

export default function OmOs({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";
  const locale = localeFromPath(useLocation().pathname);
  const t = COPY[locale] ?? COPY.da;
  const stats = STAT_VALUES.map((value, i) => ({ value, label: t.statLabels[i] }));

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
                  delay={0.3}
                />
                <HandDrawnUnderline
                  className="absolute left-0 right-0 -bottom-1 w-full h-3"
                  delay={1.1}
                />
              </span>
            </>
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="mt-8"
          >
            <span className="sticker sticker-warm">
              {t.sticker}
            </span>
          </motion.div>
        </SubpageHero>

        {/* Stats strip */}
        <ContentSection bg="white">
          <div className="grid md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[color:var(--color-border)]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                className="text-center px-8"
              >
                <CountUp
                  value={stat.value}
                  className="stat-number text-[color:var(--color-ink)]"
                />
                <p className="mt-3 text-[14px] text-[color:var(--color-text-muted)] tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </ContentSection>

        {/* About content */}
        <ContentSection bg="ivory">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                <strong className="text-[color:var(--color-ink)]">Kirurgisk klinik Brabrand</strong>{t.aboutP1Rest}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.aboutP2}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.16 }}
                className="text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
              >
                {t.aboutP3}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:var(--color-border)] shadow-[0_50px_100px_-40px_rgba(11,16,32,0.25)]">
                <img
                  src="/images/omskaering.jpg"
                  alt={t.imgAlt}
                  className="w-full h-[320px] md:h-[420px] object-cover animate-ken-burns"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </ContentSection>

        <ReviewsSlider />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
