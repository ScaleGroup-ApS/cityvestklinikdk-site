// app/routes/priser.tsx
/**
 * /priser — Pricing Page (editorial redesign).
 */
import type { Route } from "./+types/priser";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { JsonLd } from "~/components/JsonLd";
import { ReviewsSlider } from "~/components/ReviewsSlider";
import { PricingHero } from "~/components/priser/PricingHero";
import { PricingCards } from "~/components/priser/PricingCards";
import { CtaBand } from "~/components/home/CtaBand";
import { buildAltLinks, buildMeta, buildWebsiteJsonLd, getSiteUrl, localeUrl } from "~/lib/seo";
import { localeFromPath, OG_LOCALE } from "~/lib/i18n";

const SITE_NAME = "Kirurgisk klinik Brabrand";

const META = {
  da: {
    title: `Priser - ${SITE_NAME}`,
    description:
      "Tydelige priser for omskæring — efter alder og metode. Alt inklusive lovpligtig patientforsikring.",
  },
  en: {
    title: `Prices - ${SITE_NAME}`,
    description:
      "Clear prices for circumcision — by age and method. Everything including statutory patient insurance.",
  },
  sv: {
    title: `Priser - ${SITE_NAME}`,
    description:
      "Tydliga priser för omskärelse — efter ålder och metod. Allt inklusive lagstadgad patientförsäkring.",
  },
} as const;

// ── Loader ────────────────────────────────────────────────────────────────────

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  return { siteUrl };
}

// ── Meta ──────────────────────────────────────────────────────────────────────

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/priser");
  const m = META[locale] ?? META.da;
  if (!loaderData) return [{ title: m.title }];

  const { siteUrl } = loaderData;
  const pageUrl = localeUrl(siteUrl, "/priser", locale);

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
    ...buildAltLinks(siteUrl, "/priser"),
  ];
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function Priser({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />
      <JsonLd data={buildWebsiteJsonLd(siteUrl)} />

      <main className="flex-1">
        <PricingHero />
        <PricingCards />
        <ReviewsSlider />
        <div className="h-20 md:h-28" />
        <CtaBand />
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
