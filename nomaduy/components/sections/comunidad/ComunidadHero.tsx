import { getTranslations } from 'next-intl/server'

export default async function ComunidadHero() {
  const t = await getTranslations('comunidad')

  return (
    <header className="page-header page-header-blue">
      <div className="page-header-inner">
        <h1>{t.rich('hero_heading', { em: (chunks) => <em>{chunks}</em> })}</h1>
        <p>{t('hero_desc')}</p>
      </div>
    </header>
  )
}
