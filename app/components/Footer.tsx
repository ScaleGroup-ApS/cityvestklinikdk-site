import { Link, useLocation } from "react-router";
import { AnimatedWords } from "~/components/motion/AnimatedWords";
import { openCookieSettings } from "~/components/CookieConsent";
import { localeFromPath, localizedHref } from "~/lib/i18n";

interface FooterProps {
  siteName?: string;
  siteDescription?: string;
}

const UI = {
  da: {
    heading1: "Et roligt, professionelt forløb —",
    heading2: "kun et klik væk.",
    bookOnline: "Book tid online",
    writeUs: "Skriv til os",
    description:
      "Professionel omskæring af drengebørn i trygge rammer. Vi er autoriserede speciallæger og ligger i City Vest i Brabrand ved Aarhus.",
    phoneNote:
      "Kun akutte henvendelser efter omskæring – øvrige spørgsmål bedes sendt på mail.",
    navHeading: "Navigation",
    methodsHeading: "Metoder",
    legalHeading: "Juridisk",
    cookieSettings: "Cookieindstillinger",
    rights: "Alle rettigheder forbeholdes.",
    designedBy: "Designet & udviklet af",
    nav: [
      { to: "/", label: "Forside" },
      { to: "/om-omskaering", label: "Om omskæring" },
      { to: "/om-os", label: "Om os" },
      { to: "/faq", label: "FAQ" },
      { to: "/priser", label: "Priser" },
      { to: "/find-os", label: "Find os" },
      { to: "/kontakt", label: "Kontakt" },
    ],
    methods: [
      { to: "/omskaering-ved-klassisk-metode", label: "Klassisk metode" },
      { to: "/omskaering-med-ringmetoden", label: "Ringmetoden" },
      { to: "/forberedelse-foer-indgrebet", label: "Forberedelse" },
    ],
    legal: [
      { to: "/privatlivspolitik", label: "Privatlivspolitik" },
      { to: "/cookiepolitik", label: "Cookie-politik" },
    ],
  },
  en: {
    heading1: "A calm, professional experience —",
    heading2: "just a click away.",
    bookOnline: "Book an appointment online",
    writeUs: "Write to us",
    description:
      "Professional circumcision of boys in safe, caring surroundings. We are authorised medical specialists located in City Vest in Brabrand near Aarhus.",
    phoneNote:
      "For urgent enquiries after a circumcision only – please send other questions by email.",
    navHeading: "Navigation",
    methodsHeading: "Methods",
    legalHeading: "Legal",
    cookieSettings: "Cookie settings",
    rights: "All rights reserved.",
    designedBy: "Designed & developed by",
    nav: [
      { to: "/", label: "Home" },
      { to: "/om-omskaering", label: "About circumcision" },
      { to: "/om-os", label: "About us" },
      { to: "/faq", label: "FAQ" },
      { to: "/priser", label: "Prices" },
      { to: "/find-os", label: "Find us" },
      { to: "/kontakt", label: "Contact" },
    ],
    methods: [
      { to: "/omskaering-ved-klassisk-metode", label: "Classic method" },
      { to: "/omskaering-med-ringmetoden", label: "The Ring method" },
      { to: "/forberedelse-foer-indgrebet", label: "Preparation" },
    ],
    legal: [
      { to: "/privatlivspolitik", label: "Privacy policy" },
      { to: "/cookiepolitik", label: "Cookie policy" },
    ],
  },
  sv: {
    heading1: "Ett lugnt, professionellt förlopp —",
    heading2: "bara ett klick bort.",
    bookOnline: "Boka tid online",
    writeUs: "Skriv till oss",
    description:
      "Professionell omskärelse av pojkar i trygga miljöer. Vi är legitimerade specialläkare och ligger i City Vest i Brabrand vid Aarhus.",
    phoneNote:
      "Endast akuta ärenden efter omskärelse – övriga frågor ber vi er skicka via mejl.",
    navHeading: "Navigation",
    methodsHeading: "Metoder",
    legalHeading: "Juridiskt",
    cookieSettings: "Cookie-inställningar",
    rights: "Alla rättigheter förbehållna.",
    designedBy: "Designad & utvecklad av",
    nav: [
      { to: "/", label: "Startsida" },
      { to: "/om-omskaering", label: "Om omskärelse" },
      { to: "/om-os", label: "Om oss" },
      { to: "/faq", label: "FAQ" },
      { to: "/priser", label: "Priser" },
      { to: "/find-os", label: "Hitta oss" },
      { to: "/kontakt", label: "Kontakt" },
    ],
    methods: [
      { to: "/omskaering-ved-klassisk-metode", label: "Klassisk metod" },
      { to: "/omskaering-med-ringmetoden", label: "Ringmetoden" },
      { to: "/forberedelse-foer-indgrebet", label: "Förberedelse" },
    ],
    legal: [
      { to: "/privatlivspolitik", label: "Integritetspolicy" },
      { to: "/cookiepolitik", label: "Cookie-policy" },
    ],
  },
} as const;

export function Footer({
  siteName = "Kirurgisk klinik Brabrand",
  siteDescription,
}: FooterProps) {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const t = UI[locale] ?? UI.da;
  const L = (to: string) => localizedHref(to, locale);

  return (
    <footer className="relative isolate overflow-hidden bg-[color:var(--color-ink)] text-[color:var(--color-text-on-dark)]">
      <div aria-hidden className="absolute inset-0 grain grain-dark pointer-events-none" />

      {/* Oversized wordmark */}
      <div
        aria-hidden
        className="pointer-events-none select-none absolute -bottom-10 left-0 right-0 text-center font-display leading-none"
        style={{
          fontSize: "clamp(6rem, 24vw, 22rem)",
          color: "rgba(237,239,245,0.04)",
          fontWeight: 300,
          letterSpacing: "-0.05em",
        }}
      >
        cityvest
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 pt-20 pb-10">
        {/* Top: intent + CTA */}
        <div className="grid lg:grid-cols-12 gap-10 pb-20 border-b border-white/10">
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-light mb-5">Kirurgisk klinik Brabrand</p>
            <h3 className="display-xl text-white leading-[1.05] max-w-3xl">
              <AnimatedWords
                as="span"
                mode="inView"
                text={t.heading1}
                className="block"
              />
              <AnimatedWords
                as="span"
                mode="inView"
                text={t.heading2}
                className="block font-display italic font-light text-[color:var(--color-accent-warm-soft)]"
                delay={0.2}
              />
            </h3>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end items-end">
            <div className="flex flex-wrap gap-3">
              <Link to={L("/booking")} className="btn-gradient btn-on-dark">
                {t.bookOnline}
                <span className="btn-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
              <Link to={L("/kontakt")} className="btn-gradient btn-outline-on-dark">
                {t.writeUs}
              </Link>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 pt-16 pb-14">
          <div className="col-span-2 lg:col-span-4">
            <Link to={L("/")} className="inline-flex items-center">
              <span className="font-display text-2xl text-white leading-none">
                Kirurgisk klinik Brabrand
              </span>
            </Link>
            <p className="mt-5 text-[14px] leading-[1.8] text-[color:var(--color-text-on-dark-muted)] max-w-xs">
              {siteDescription ?? t.description}
            </p>

            <ul className="mt-8 space-y-3 text-[13px] text-[color:var(--color-text-on-dark)]">
              <li className="flex items-start gap-3">
                <IconMail />
                <a href="mailto:info@cityvestklinik.dk" className="animated-link">
                  info@cityvestklinik.dk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconPin />
                Gudrunsvej 7, 8220 Brabrand
              </li>
              <li className="flex items-start gap-3">
                <IconPhone />
                <span>
                  <a href="tel:+4520763516" className="animated-link">
                    20 76 35 16
                  </a>
                  <span className="block mt-1 text-[color:var(--color-text-on-dark-muted)]">
                    {t.phoneNote}
                  </span>
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="eyebrow eyebrow-light mb-5">{t.navHeading}</h4>
            <ul className="space-y-3">
              {t.nav.map((item) => (
                <FooterLink key={item.to} to={L(item.to)} label={item.label} />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="eyebrow eyebrow-light mb-5">{t.methodsHeading}</h4>
            <ul className="space-y-3">
              {t.methods.map((item) => (
                <FooterLink key={item.to} to={L(item.to)} label={item.label} />
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="eyebrow eyebrow-light mb-5">{t.legalHeading}</h4>
            <ul className="space-y-3">
              {t.legal.map((item) => (
                <FooterLink key={item.to} to={L(item.to)} label={item.label} />
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="animated-link text-[14px] text-[color:var(--color-text-on-dark-muted)] hover:text-white transition-colors text-left"
                >
                  {t.cookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-white/10 text-[12px] text-[color:var(--color-text-on-dark-muted)]">
          <p>
            © {year} {siteName}. {t.rights}
          </p>
          <p>
            {t.designedBy}{" "}
            <a
              href="https://scaleweb.dk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white animated-link"
            >
              Scaleweb
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, label }: { to: string; label: string }) {
  return (
    <li>
      <Link
        to={to}
        className="animated-link text-[14px] text-[color:var(--color-text-on-dark-muted)] hover:text-white transition-colors"
      >
        {label}
      </Link>
    </li>
  );
}

function IconPin() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-[color:var(--color-accent-warm-soft)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-[color:var(--color-accent-warm-soft)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-[color:var(--color-accent-warm-soft)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}
