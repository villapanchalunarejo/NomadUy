export const siteLanguages = ['es','en','pt','de','zh','ru','uk','sr','fr'] as const
export type SiteLanguage = typeof siteLanguages[number]
export const editorialLanguages = ['de','zh','ru','uk','sr','fr'] as const
export type EditorialLanguage = typeof editorialLanguages[number]
// Enable French account selection only after the existing database locale whitelist is extended.
export const frenchAccountLocaleEnabled = false as boolean
export const languageOptions = [
 ['es','Español'],['en','English'],['pt','Português'],['de','Deutsch'],['zh','简体中文'],
 ['ru','Русский'],['uk','Українська'],['sr','Српски'],['fr','Français'],
] as const
export const isEditorialLanguage=(locale:string):locale is EditorialLanguage=>editorialLanguages.includes(locale as EditorialLanguage)
