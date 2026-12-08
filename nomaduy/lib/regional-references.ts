import { arrivalLocale } from './arrival-links'

export function regionalReferences(text: string, locale: string) {
  const i = { es: 0, en: 1, pt: 2 }[arrivalLocale(locale)]
  const lunarejo = /lunarejo|villa.pancha/i.test(text)
  const north = lunarejo || /norte|north|rivera|tacuarembo|tacuarembó|artigas|salto|paysandu|paysandú|minas.de.corrales/i.test(text)
  const links: { label: string; url: string }[] = []
  if (lunarejo) links.push(
    { label: ['Conocé el Valle del Lunarejo', 'Discover the Lunarejo Valley', 'Conheça o Vale do Lunarejo'][i], url: 'https://lunarejo.uy' },
    { label: 'Nodo Lunarejo', url: 'https://nodolunarejo.uy' },
    { label: 'Villa Pancha', url: 'https://villapancha.uy' },
  )
  if (north) links.push(
    { label: ['Del Minero · Safari Minero', 'Del Minero · Mining Safari', 'Del Minero · Safári Mineiro'][i], url: 'https://delminero.uy' },
    { label: 'Destino Binacional', url: 'https://destinobinacional.com' },
    { label: ['Área Binacional · Emprendimientos', 'Área Binacional · Entrepreneurship', 'Área Binacional · Empreendedorismo'][i], url: 'https://areabinacional.org' },
  )
  return links
}
