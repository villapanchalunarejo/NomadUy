import GuideDoodle from '@/components/illustrations/GuideDoodle'
import { getLocale } from 'next-intl/server'
import PageSubtitle from '@/components/ui/PageSubtitle'

export default async function ConocerHero() {
  const locale = await getLocale()
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0

  return (
    <header className="page-header page-header-blue">
      <div className="page-header-inner">
        <h1>{['Descubrí Uruguay', 'Discover Uruguay', 'Descubra o Uruguai'][i]}</h1>
        <PageSubtitle>
          {
            [
              'Recorré las regiones, elegí una ruta o buscá planes para el fin de semana.',
              'Explore the regions, pick a route or find weekend plans.',
              'Explore as regiões, escolha uma rota ou encontre programas para o fim de semana.',
            ][i]
          }
        </PageSubtitle>
        <GuideDoodle topic="/conocer-uruguay" variant="header"/>
      </div>
    </header>
  )
}
