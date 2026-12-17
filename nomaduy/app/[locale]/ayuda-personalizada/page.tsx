import PagePhoto from '@/components/photos/PagePhoto'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import { pageSeo } from '@/lib/seo'
import { setRequestLocale } from 'next-intl/server'
import { arrivalLocale } from '@/lib/arrival-links'
import { whatsappHref } from '@/lib/camila'
import HelpForm from './HelpForm'
import './help.css'

type Props = { params: Promise<{ locale: string }> }
const title = ['Ayuda personalizada', 'Personal support', 'Ajuda personalizada']
const intro = [
  'Elegí los servicios que te interesan. El equipo de NomadUY te orienta y te confirma el alcance y el costo antes de contratar.',
  'Choose the services you need. The NomadUY team will explain your options, scope and fees before you book.',
  'Escolha os serviços de seu interesse. A equipe do NomadUY orienta você e confirma o escopo e o valor antes da contratação.',
]
export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const i = { es: 0, en: 1, pt: 2 }[arrivalLocale(locale)]
  return pageSeo('/ayuda-personalizada', locale, title[i] + ' · Uruguay', intro[i])
}
export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const lang = arrivalLocale(locale)
  const i = { es: 0, en: 1, pt: 2 }[lang]
  return (
    <>
      <Nav />
      <header className="page-header page-header-blue">
        <div className="page-header-inner">
          <h1>{title[i]}</h1>
          <p>{intro[i]}</p>
        <PagePhoto/></div>
      </header>
      <main className="main-wrap help-wrap">
        <div className="nomad-support-actions">
          <a data-button-kind="secondary"
            className="nomad-support-whatsapp"
            href={whatsappHref(lang)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp</a>
          <a data-button-kind="secondary" href={'mailto:info@nomad.com.uy?subject=' + encodeURIComponent('NomadUY · ' + title[i])}>
            info@nomad.com.uy
          </a>
        </div>
        <details className="topic-fold" id="consulta" open>
          <summary>
            <h2>{['Formulario de contacto', 'Contact form', 'Formulário de contato'][i]}</h2>
          </summary>
          <HelpForm i={i} />
        </details>
      </main>
      <Footer />
    </>
  )
}
