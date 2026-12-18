export const siteLanguages = ['es','en','pt','de','zh','ru','uk','sr'] as const
export type SiteLanguage = typeof siteLanguages[number]
export const editorialLanguages = ['de','zh','ru','uk','sr'] as const
export type EditorialLanguage = typeof editorialLanguages[number]
export const languageOptions = [
 ['es','Español'],['en','English'],['pt','Português'],['de','Deutsch'],['zh','简体中文'],
 ['ru','Русский'],['uk','Українська'],['sr','Српски'],
] as const
export const isEditorialLanguage=(locale:string):locale is EditorialLanguage=>editorialLanguages.includes(locale as EditorialLanguage)
