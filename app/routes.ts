import { type RouteConfig, index, route } from "@react-router/dev/routes";

// English pages that exist today (must match EN_READY in app/lib/i18n.ts).
// React Router needs a distinct module file per route, so each English page is
// a thin re-export wrapper of its Danish module (e.g. routes/en.index.tsx →
// routes/index.tsx); the shared components read the locale from the URL.
const EN_PAGES: Array<[path: string, file: string]> = [
  ["en", "routes/en.index.tsx"], // the `/en` home
  ["en/priser", "routes/en.priser.tsx"],
  ["en/om-omskaering", "routes/en.om-omskaering.tsx"],
  ["en/omskaering-ved-klassisk-metode", "routes/en.omskaering-ved-klassisk-metode.tsx"],
  ["en/omskaering-med-ringmetoden", "routes/en.omskaering-med-ringmetoden.tsx"],
  ["en/forberedelse-foer-indgrebet", "routes/en.forberedelse-foer-indgrebet.tsx"],
  ["en/om-os", "routes/en.om-os.tsx"],
  ["en/faq", "routes/en.faq.tsx"],
  ["en/find-os", "routes/en.find-os.tsx"],
  ["en/booking", "routes/en.booking.tsx"],
  ["en/kontakt", "routes/en.kontakt.tsx"],
  ["en/privatlivspolitik", "routes/en.privatlivspolitik.tsx"],
  ["en/cookiepolitik", "routes/en.cookiepolitik.tsx"],
  // Utility targets routed under /en but kept OUT of EN_READY (noindex) — so the
  // switcher/nav never links to them, but a direct /en submit/confirmation works.
  ["en/kontakt-send", "routes/en.kontakt-send.tsx"],
  ["en/tak-for-din-besked", "routes/en.tak-for-din-besked.tsx"],
  ["en/tak-for-din-booking", "routes/en.tak-for-din-booking.tsx"],
];

// Swedish pages (/sv/…) — mirror of EN_PAGES (must match SV_READY in
// app/lib/i18n.ts). Each is a thin re-export wrapper of its Danish module, same
// pattern as the English pages: the shared components read the locale from the
// URL, so one implementation serves all three languages.
const SV_PAGES: Array<[path: string, file: string]> = [
  ["sv", "routes/sv.index.tsx"], // the `/sv` home
  ["sv/priser", "routes/sv.priser.tsx"],
  ["sv/om-omskaering", "routes/sv.om-omskaering.tsx"],
  ["sv/omskaering-ved-klassisk-metode", "routes/sv.omskaering-ved-klassisk-metode.tsx"],
  ["sv/omskaering-med-ringmetoden", "routes/sv.omskaering-med-ringmetoden.tsx"],
  ["sv/forberedelse-foer-indgrebet", "routes/sv.forberedelse-foer-indgrebet.tsx"],
  ["sv/om-os", "routes/sv.om-os.tsx"],
  ["sv/faq", "routes/sv.faq.tsx"],
  ["sv/find-os", "routes/sv.find-os.tsx"],
  ["sv/booking", "routes/sv.booking.tsx"],
  ["sv/kontakt", "routes/sv.kontakt.tsx"],
  ["sv/privatlivspolitik", "routes/sv.privatlivspolitik.tsx"],
  ["sv/cookiepolitik", "routes/sv.cookiepolitik.tsx"],
  // Utility targets routed under /sv but kept OUT of SV_READY (noindex) — so the
  // switcher/nav never links to them, but a direct /sv submit/confirmation works.
  ["sv/kontakt-send", "routes/sv.kontakt-send.tsx"],
  ["sv/tak-for-din-besked", "routes/sv.tak-for-din-besked.tsx"],
  ["sv/tak-for-din-booking", "routes/sv.tak-for-din-booking.tsx"],
];

export default [
  index("routes/index.tsx"),
  route("robots.txt", "routes/robots[.]txt.tsx"),
  route("sitemap.xml", "routes/sitemap[.]xml.tsx"),
  route("llms.txt", "routes/llms[.]txt.tsx"),

  // Content pages — slugs match the live cityvestklinik.dk URLs
  route("om-omskaering", "routes/om-omskaering.tsx"),
  route("omskaering-ved-klassisk-metode", "routes/omskaering-ved-klassisk-metode.tsx"),
  route("omskaering-med-ringmetoden", "routes/omskaering-med-ringmetoden.tsx"),
  route("forberedelse-foer-indgrebet", "routes/forberedelse-foer-indgrebet.tsx"),
  route("om-os", "routes/om-os.tsx"),
  route("faq", "routes/faq.tsx"),
  route("priser", "routes/priser.tsx"),
  route("find-os", "routes/find-os.tsx"),

  // Contact (form UI + action-only endpoint + confirmation page)
  route("kontakt", "routes/kontakt.tsx"),
  route("kontakt-send", "routes/kontakt-send.tsx"),
  route("tak-for-din-besked", "routes/tak-for-din-besked.tsx"),

  // Same-origin ALTCHA challenge proxy (bypasses the upstream CORS allowlist)
  route("altcha/:siteId/challenge", "routes/altcha.$siteId.challenge.tsx"),

  // Booking
  route("booking", "routes/booking.tsx"),
  route("tak-for-din-booking", "routes/tak-for-din-booking.tsx"),

  // Legal
  route("privatlivspolitik", "routes/privatlivspolitik.tsx"),
  route("cookiepolitik", "routes/cookiepolitik.tsx"),

  // English pages (/en/…). Each is a thin re-export of its Danish module — the
  // shared components read the active locale from the URL (see app/lib/i18n.ts),
  // so one implementation serves both languages. A page joins this list in the
  // same PR that adds its English copy + wrapper, and is also added to EN_READY.
  ...EN_PAGES.map(([path, file]) => route(path, file, { id: `en-${path.replace(/\//g, "-")}` })),

  // Swedish pages (/sv/…). Same wrapper pattern as the English pages above; a
  // page joins this list in the same PR that adds its Swedish copy + wrapper,
  // and is also added to SV_READY.
  ...SV_PAGES.map(([path, file]) => route(path, file, { id: `sv-${path.replace(/\//g, "-")}` })),

  // Splat — trailing-slash normalization + legacy redirects, else 404
  route("*", "routes/catch-all.tsx"),
] satisfies RouteConfig;
