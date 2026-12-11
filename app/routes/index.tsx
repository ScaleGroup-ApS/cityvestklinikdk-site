/**
 * Homepage Route — Kirurgisk klinik Brabrand (Cityvest Klinik).
 */
import type { Route } from "./+types/index";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { HeroSection } from "~/components/home/HeroSection";
import { SocialProof } from "~/components/home/SocialProof";
import { ServicesSection } from "~/components/home/ServicesSection";
import { ProcessTimeline } from "~/components/home/ProcessTimeline";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { FaqTeaser } from "~/components/home/FaqTeaser";
import { CtaBand } from "~/components/home/CtaBand";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, getSiteUrl, localeUrl } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

const SITE_NAME = "Kirurgisk klinik Brabrand";

const META = {
  da: {
    title: "Kirurgisk klinik Brabrand | Professionel omskæring",
    description:
      "Professionel omskæring af drengebørn i trygge rammer. Vi er autoriserede speciallæger med mange års erfaring og ligger i City Vest i Brabrand ved Aarhus.",
  },
  en: {
    title: "Kirurgisk klinik Brabrand | Professional circumcision",
    description:
      "Professional circumcision of boys in safe, reassuring surroundings. We are licensed specialist doctors with many years of experience, located in City Vest in Brabrand near Aarhus.",
  },
  sv: {
    title: "Kirurgisk klinik Brabrand | Professionell omskärelse",
    description:
      "Professionell omskärelse av pojkar i trygga miljöer. Vi är legitimerade specialläkare med många års erfarenhet och ligger i City Vest i Brabrand vid Aarhus.",
  },
} as const;

// ── Loader ───────────────────────────────────────────────────────────────────

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  return { siteUrl };
}

// ── Meta ─────────────────────────────────────────────────────────────────────

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const pageUrl = localeUrl(siteUrl, "/", locale);

  return [
    ...buildMeta({
      title: m.title,
      description: m.description,
      url: pageUrl,
      siteName: SITE_NAME,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks(siteUrl, "/"),
  ];
}

// ── Component ────────────────────────────────────────────────────────────────

export default function Index({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={SITE_NAME} lightBg />

      {/* Structured Data */}
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <HeroSection />
        <SocialProof />
        <ServicesSection />
        <ProcessTimeline />
        <ReviewsSlider />
        <FaqTeaser />
        <CtaBand />
      </main>

      <Footer siteName={SITE_NAME} />
    </div>
  );
}
