import { CONTACT_SPAM_ERROR, verifyContactSubmission } from '~/lib/contact-spam.server';
import { data, Link, redirect, useActionData, useLocation } from "react-router";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { SubpageHero } from "~/components/shared/SubpageHero";
import { ContentSection } from "~/components/shared/ContentSection";
import { submitContactForm } from "~/lib/crm.server";
import { localeFromPath, localizePath } from "~/lib/i18n";
import type { Route } from "./+types/kontakt-send";

// Per-locale copy for the no-JS confirmation page. The page is noindex,nofollow
// (a POST target, never crawled), so it carries no canonical/hreflang — only
// the title and visible copy are localised. A successful submission redirects
// to /tak-for-din-besked, so this component only ever renders the error state.
const COPY = {
  da: {
    title: "Kontakt Kirurgisk klinik Brabrand",
    eyebrow: "Kontakt",
    errHeadline: "Beskeden kunne ikke sendes.",
    genericError: "Der opstod en fejl. Prøv venligst igen.",
    back: "Tilbage til kontakt",
  },
  en: {
    title: "Contact Kirurgisk klinik Brabrand",
    eyebrow: "Contact",
    errHeadline: "The message could not be sent.",
    genericError: "An error occurred. Please try again.",
    back: "Back to contact",
  },
  sv: {
    title: "Kontakta Kirurgisk klinik Brabrand",
    eyebrow: "Kontakt",
    errHeadline: "Meddelandet kunde inte skickas.",
    genericError: "Ett fel uppstod. Försök igen.",
    back: "Tillbaka till kontakt",
  },
} as const;

// The action returns Danish error strings; map the known ones to English on the
// English page. Unknown values fall back to the generic error.
const DA_TO_EN_ERRORS: Record<string, string> = {
  "Udfyld venligst navn og email.": "Please fill in your name and email.",
  "Beskeden kunne ikke sendes. Prøv igen.": "The message could not be sent. Please try again.",
  "Bekræft venligst, at du ikke er en robot, og prøv igen.":
    "Please confirm that you are not a robot and try again.",
};

// Same mapping for the Swedish page.
const DA_TO_SV_ERRORS: Record<string, string> = {
  "Udfyld venligst navn og email.": "Fyll i namn och e-post.",
  "Beskeden kunne ikke sendes. Prøv igen.": "Meddelandet kunde inte skickas. Försök igen.",
  "Bekræft venligst, at du ikke er en robot, og prøv igen.":
    "Bekräfta att du inte är en robot och försök igen.",
};

// Which error map applies per locale (Danish shows the raw action strings).
const ERROR_MAPS: Partial<Record<"en" | "sv", Record<string, string>>> = {
  en: DA_TO_EN_ERRORS,
  sv: DA_TO_SV_ERRORS,
};

export function meta({ location }: Route.MetaArgs) {
  const t = COPY[localeFromPath(location?.pathname ?? "/kontakt-send")] ?? COPY.da;
  return [
    { title: t.title },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

// Action-only route (#kontakt-form): the contact form on /kontakt posts here
// via useFetcher. On success the action redirects to the /tak-for-din-besked
// confirmation page — the fetcher follows the redirect (JS) and a full POST
// navigation follows it too (no-JS), so both land on the same thank-you page.
// Errors return inline data instead, which the fetcher renders on the contact
// page (JS) or the component below renders (no-JS) — progressive enhancement.
const CONFIRMATION_PATH = "/tak-for-din-besked";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  // Honeypot: real visitors never fill this (it's visually hidden). A filled
  // value means a bot filled every field blindly — silently pretend success
  // (same redirect as a real submission) rather than surfacing an error that
  // would teach it to adapt.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return redirect(CONFIRMATION_PATH);
  }

  const name = String(formData.get("fulde_navn") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("telefon") ?? "").trim();
  const topic = String(formData.get("emne") ?? "").trim();
  const message = String(formData.get("besked") ?? "").trim();

  if (!name || !email) {
    return data({ ok: false, error: "Udfyld venligst navn og email." }, { status: 400 });
  }

  // The topic <select> is optional and not part of the CRM contract, so fold it
  // into the free-text message the clinic receives rather than dropping it.
  const composedMessage =
    [topic ? `Emne: ${topic}` : null, message || null].filter(Boolean).join("\n\n") || undefined;

  if (!(await verifyContactSubmission(formData))) {
    return data({ ok: false, error: CONTACT_SPAM_ERROR }, { status: 422 });
  }

  let res: Response;
  try {
    res = await submitContactForm({
      name,
      email,
      phone: phone || undefined,
      message: composedMessage,
      sourceUrl: request.headers.get("referer") ?? undefined,
    });
  } catch (error) {
    console.error("kontakt-send: failed to reach CRM", error);
    return data({ ok: false, error: "Beskeden kunne ikke sendes. Prøv igen." }, { status: 502 });
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(`kontakt-send: CRM rejected submission (${res.status})`, body);
    return data({ ok: false, error: "Beskeden kunne ikke sendes. Prøv igen." }, { status: 502 });
  }

  return redirect(CONFIRMATION_PATH);
}

// No-JS fallback page: only rendered on a full POST navigation that returns an
// error (JS disabled). A successful submission redirects to /tak-for-din-besked
// instead, so this component never shows a success state. With JS, the fetcher
// on /kontakt handles errors inline.
export default function KontaktSend() {
  const result = useActionData<typeof action>();
  const siteName = "Kirurgisk klinik Brabrand";
  const locale = localeFromPath(useLocation().pathname);
  const t = COPY[locale] ?? COPY.da;

  const rawError = result && "error" in result ? result.error : undefined;
  const errorMap = locale === "en" || locale === "sv" ? ERROR_MAPS[locale] : undefined;
  const shownError = rawError
    ? errorMap
      ? (errorMap[rawError] ?? t.genericError)
      : rawError
    : t.genericError;

  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={siteName} lightBg />

      <main className="flex-1">
        <SubpageHero
          eyebrow={t.eyebrow}
          headline={t.errHeadline}
          body={shownError}
        />

        <ContentSection bg="white" narrow>
          <Link
            to={localizePath("/kontakt", locale)}
            className="animated-link text-[color:var(--color-ink)] font-medium text-[15px]"
          >
            {t.back}
          </Link>
        </ContentSection>
      </main>

      <Footer siteName={siteName} />
    </div>
  );
}
