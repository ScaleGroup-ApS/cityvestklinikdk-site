// English prices page (`/en/priser`). Re-exports the Danish priser route — the
// component, loader and meta read the active locale from the URL
// (see app/lib/i18n.ts), so one implementation serves both languages.
export { default, loader, meta } from "./priser";
