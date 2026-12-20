import PreviewCard from '@/components/ui/PreviewCard'
import UruguayXXI from '@/components/UruguayXXI'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { AgendaContent, SocialContent } from '@/components/sections/discover/Content'
import Recommendations from '@/components/sections/discover/Recommendations'
import Nav from '@/components/layout/Nav'
import JoinForm from '@/components/sections/comunidad/JoinForm'
import ComunidadHero from '@/components/sections/comunidad/ComunidadHero'
import CommunityCarousel from '@/components/sections/comunidad/CommunityCarousel'
import EventsSection from '@/components/sections/comunidad/EventsSection'
import Footer from '@/components/layout/Footer'
import { getUpcomingEvents, calendarPublicUrl } from '@/lib/calendar'

const searchCopy = {
  es: [
    'Comunidad de nómadas y migrantes en Uruguay',
    'Encontrá encuentros, talleres, intercambios de idiomas y recomendaciones para conocer gente en Uruguay.',
  ],
  en: [
    'Digital nomad and migrant community in Uruguay',
    'Find meetups, workshops, language exchanges and tips for meeting people in Uruguay.',
  ],
  pt: [
    'Comunidade de nômades e migrantes no Uruguai',
    'Encontre encontros, oficinas, intercâmbios de idiomas e dicas para conhecer pessoas no Uruguai.',
  ],
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [title, description] = searchCopy[locale === 'en' || locale === 'pt' ? locale : 'es']
  return pageSeo('/comunidad', locale, title, description)
}

export default async function ComunidadPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const events = await getUpcomingEvents()
  const calendarUrl = calendarPublicUrl()

  return (
    <>
      <Nav />
      <ComunidadHero />
      <main className="main-wrap arrival-wrap community-topics">
        <SocialContent locale={locale} />
        <section id="eventos">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>
                {locale === 'en'
                  ? 'NomadUY event calendar'
                  : locale === 'pt'
                    ? 'Agenda de eventos NomadUY'
                    : 'Calendario de eventos de NomadUY'}
              </h2>
            </summary>
            <EventsSection events={events} calendarUrl={calendarUrl} />
          </PreviewCard>
        </section>
        <AgendaContent />
        <Recommendations />
        <PreviewCard className="topic-fold" id="unirme">
          <summary>
            <h2>
              {locale === 'en'
                ? 'Join NomadUY'
                : locale === 'pt'
                  ? 'Entre na comunidade'
                  : 'Sumate a NomadUY'}
            </h2>
          </summary>
          <JoinForm />
        </PreviewCard>
        <section id="galeria">
          <PreviewCard className="topic-fold">
            <summary>
              <h2>
                {locale === 'en'
                  ? 'Community photos'
                  : locale === 'pt'
                    ? 'Fotos da comunidade'
                    : 'Fotos de la comunidad'}
              </h2>
            </summary>
            <CommunityCarousel />
          </PreviewCard>
        </section>
      </main>
      <UruguayXXI locale={locale} topics={['spanish', 'culture', 'study', 'degree']} />
      <Footer />
    </>
  )
}
