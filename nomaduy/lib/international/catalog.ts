import pages from './pages.json'
export type InternationalLocale='de'|'zh'
export const internationalPages=pages
export {internationalAliases,internationalPaths,internationalPath} from './paths'
export function internationalGuide(path:string){return pages.find(p=>p.path===path)}
