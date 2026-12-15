// Swedish `/sv/omskaering-med-ringmetoden` — re-exports the Danish module; the component, loader
// and meta read the active locale from the URL (see app/lib/i18n.ts), so one
// implementation serves all three languages.
export { default, loader, meta } from "./omskaering-med-ringmetoden";
