export function relocationLinks(locale: string) {
  const english = locale === 'en'
  return {
    guruTravel: english ? 'https://www.guruguay.com/travel-to-uruguay/' : 'https://www.guruguay.com/es/travel-to-uruguay/',
    guruConsult: english ? 'https://www.guruguay.com/private-consultations/' : 'https://www.guruguay.com/es/consultas-privadas/',
    sierra: 'https://sierraatlantica.com/' + (english ? '' : 'es/') + 'services/individual-and-family-relocation/',
  }
}
