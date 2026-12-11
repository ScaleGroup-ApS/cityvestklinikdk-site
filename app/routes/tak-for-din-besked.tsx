import type { Route } from "./+types/tak-for-din-besked";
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
import { localeFromPath, localizedHref, OG_LOCALE } from "~/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  da: {
    heroEyebrow: "Kontakt · Bekræftelse",
    heroLine1: "Tak for din",
    heroLine2: "besked.",
    heroBody:
      "Vi har modtaget din besked og vender tilbage til dig hurtigst muligt — typisk inden for 24 timer på hverdage. Du er altid velkommen til at kontakte os direkte, hvis du har et akut spørgsmål.",
    faqPre: "Mens du venter på svar, finder du måske allerede svaret blandt vores ",
    faqLink: "ofte stillede spørgsmål",
    faqMid: " eller i afsnittet ",
    prepLink: "Forberedelse før omskæring",
    faqPost: ".",
    contactIntro: "Har du brug for at nå os med det samme, kan du kontakte os her:",
    backLink: "← Tilbage til forsiden",
    metaTitle: "Tak for din besked | Kirurgisk klinik Brabrand",
    metaDescription:
      "Tak fordi du har skrevet til Kirurgisk klinik Brabrand. Vi har modtaget din besked og vender tilbage til dig hurtigst muligt.",
  },
  en: {
    heroEyebrow: "Contact · Confirmation",
    heroLine1: "Thank you for your",
    heroLine2: "message.",
    heroBody:
      "We have received your message and will get back to you as soon as possible — typically within 24 hours on weekdays. You are always welcome to contact us directly if you have an urgent question.",
    faqPre: "While you wait for a reply, you may already find the answer among our ",
    faqLink: "frequently asked questions",
    faqMid: " or in the section ",
    prepLink: "Preparation before circumcision",
    faqPost: ".",
    contactIntro: "If you need to reach us right away, you can contact us here:",
    backLink: "← Back to the home page",
    metaTitle: "Thank you for your message | Kirurgisk klinik Brabrand",
    metaDescription:
      "Thank you for writing to Kirurgisk klinik Brabrand. We have received your message and will get back to you as soon as possible.",
  },
} as const;

export async function loader({ request }: Route.LoaderArgs) {
  const siteUrl = getSiteUrl(request);
  return { siteUrl };
}

export function meta({ loaderData, location }: Route.MetaArgs) {
  const locale = localeFromPath(location?.pathname ?? "/tak-for-din-besked");
  const m = locale === "en" ? COPY.en : COPY.da;
  if (!loaderData) return [{ title: m.metaTitle }];
  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";
  const pageUrl = localeUrl(siteUrl, "/tak-for-din-besked", locale);
  return [
    ...buildMeta({
      title: m.metaTitle,
      description: m.metaDescription,
      url: pageUrl,
      siteName,
      siteUrl,
      type: "website",
      locale: OG_LOCALE[locale],
      noindex: true,
    }),
    { tagName: "link", rel: "canonical", href: pageUrl },
    ...buildAltLinks(siteUrl, "/tak-for-din-besked"),
  ];
}

export default function TakForDinBesked({ loaderData }: Route.ComponentProps) {
  const { siteUrl } = loaderData;
  const siteName = "Kirurgisk klinik Brabrand";
  const locale = localeFromPath(useLocation().pathname);
  const t = locale === "en" ? COPY.en : COPY.da;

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
            {t.faqPre}
            <Link
              to={localizedHref("/faq", locale)}
              className="animated-link text-[color:var(--color-ink)] font-medium"
            >
              {t.faqLink}
            </Link>
            {t.faqMid}
            <Link
              to={localizedHref("/forberedelse-foer-indgrebet", locale)}
              className="animated-link text-[color:var(--color-ink)] font-medium"
            >
              {t.prepLink}
            </Link>
            {t.faqPost}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="mt-6 text-[17px] leading-[1.8] text-[color:var(--color-text-muted)]"
          >
            {t.contactIntro}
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
              <span aria-hidden>📞</span>
              <a href="tel:+4520763516" className="animated-link font-medium">
                20 76 35 16
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden>📍</span>
              <span>Gudrunsvej 7, 8220 Brabrand</span>
            </li>
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.26 }}
            className="mt-10"
          >
            <Link
              to={localizedHref("/", locale)}
              className="animated-link text-[color:var(--color-ink)] font-medium text-[15px]"
            >
              {t.backLink}
            </Link>
          </motion.div>
        </ContentSection>
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
