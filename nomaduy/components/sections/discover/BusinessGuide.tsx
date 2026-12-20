import PreviewCard from '@/components/ui/PreviewCard'
import {sectors,zones} from '@/lib/business-options'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { categoriesFor } from '@/lib/softlanding'
import { officialResources } from '@/lib/uruguay-xxi'
export default function BusinessGuide({ locale }: { locale: string }) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  const resources = officialResources(locale)
  const local = (title: string, path: string) => (
    <a key={path} href={localizeHref(path, locale)}>
      {title}</a>
  )
  const ext = (title: string, path: string) => (
    <a key={path} href={path} {...linkTarget(path)}>
      {title}</a>
  )
  return (
    <div className="business-guide">
      <div className="discovery-actions">
        {local(
          t(
            'NomadUY · Asesoramiento personalizado',
            'NomadUY · Personal support',
            'NomadUY · Ajuda personalizada',
          ),
          '/ayuda-personalizada',
        )}
        {local(t('Ver todos los servicios', 'All services', 'Ver todos os serviços'), '/servicios')}
      </div>
      <PreviewCard className="topic-fold" id="ecosistema">
        <summary>
          <h2>{t('Ecosistema emprendedor', 'Startup ecosystem', 'Ecossistema empreendedor')}</h2>
        </summary>
        <p>
          {t(
            'En Uruguay podés empezar con un Centro Pyme de ANDE para revisar tu modelo de negocio y tus costos. Si necesitás validar una innovación, las incubadoras de universidades y centros tecnológicos te conectan con mentores y posibles socios. Consultá los llamados de ANII y ANDE según la etapa de tu proyecto. Para exportar o instalar una operación regional, Uruguay XXI ofrece información sectorial y orientación al inversor.',
            'Start with an ANDE small business centre to review your business model and costs. University and technology incubators can connect you with mentors and partners to test an idea. Check ANII and ANDE programmes for your stage. Uruguay XXI provides market information and guidance for exporters and investors.',
            'Comece por um Centro Pyme da ANDE para revisar o modelo de negócio e os custos. Incubadoras de universidades e centros tecnológicos conectam você a mentores e parceiros para validar uma inovação. Consulte editais da ANII e da ANDE conforme a fase do projeto. O Uruguay XXI orienta exportadores e investidores.',
          )}
        </p>
        <div className="discovery-actions">
          {ext('ANDE', 'https://ande.org.uy/centros-pymes.html')}
          {ext('ANII', 'https://www.anii.org.uy/apoyos/emprendimientos/')}
          {ext('Uruguay Emprendedor', 'https://www.uruguayemprendedor.uy/')}
          {ext('Uruguay XXI · ' + resources.guide.title, resources.guide.href)}
        </div>
      </PreviewCard>
      <PreviewCard className="topic-fold" id="softlanding">
        <summary>
          <h2>
            {t(
              'Softlanding para instalarte y abrir tu empresa',
              'Soft landing for founders and their teams',
              'Soft landing para empreendedores e equipes',
            )}
          </h2>
        </summary>
        <div className="service-body">
          <p>
            {t(
              'Antes de abrir la empresa, definí dónde vas a facturar, si contratarás personal y qué domicilio fiscal necesitás. NomadUY puede coordinar una consulta contable y jurídica, la apertura, las gestiones bancarias y la llegada de tu familia o equipo.',
              'Before registering, decide where you will invoice clients, whether you will hire staff and what you need for a tax address. NomadUY can coordinate legal and accounting advice, company formation, banking and relocation for families or teams.',
              'Antes de abrir a empresa, defina onde vai faturar, se vai contratar e qual endereço fiscal precisa. O NomadUY pode coordenar assessoria contábil e jurídica, abertura da empresa, serviços bancários e mudança da família ou equipe.',
            )}
          </p>
          <div className="business-links">
            {local(
              t('Proveedores de softlanding', 'Soft landing providers', 'Fornecedores de soft landing'),
              '/servicios#softlanding',
            )}
            {categoriesFor(locale).map((item) => local(item.title[i], '/servicios#softlanding-' + item.id))}
            {local(t('Planes para empresas', 'Corporate plans', 'Planos empresariais'), '/corporaciones')}
            {local(
              t('Espacios de coworking', 'Coworking spaces', 'Espaços de coworking'),
              '/trabajo#coworks',
            )}
            {local(t('Buscar alquiler', 'Find a rental', 'Buscar aluguel'), '/servicios#vivienda')}
          </div>
        </div>
      </PreviewCard>
      <PreviewCard className="topic-fold" id="sectores">
        <summary>
          <h2>
            {t(
              'Industrias y oportunidades en Uruguay',
              'Industries and opportunities in Uruguay',
              'Setores e oportunidades no Uruguai',
            )}
          </h2>
        </summary>
        <div className="service-body discovery-grid">
          {sectors.map(([title, description, url]) => (
            <article key={url} className="discovery-card">
              <h4>{title[i]}</h4>
              <p>{description[i]}</p>
              <div className="discovery-actions">{ext('Uruguay XXI · ' + title[i], url)}</div>
            </article>
          ))}
        </div>
      </PreviewCard>
      <PreviewCard className="topic-fold" id="zonas-francas">
        <summary>
          <h2>
            {t(
              'Zonas francas de servicios globales',
              'Free zones for global services',
              'Zonas francas de serviços globais',
            )}
          </h2>
        </summary>
        <div className="service-body">
          <p>
            {t(
              'Para operar desde Colonia del Sacramento, considerá Zona Franca del Plata. En Montevideo, compará WTC Free Zone, Aguada Park y Zonamerica. Pedí una propuesta para la misma cantidad de puestos y revisá conectividad, acceso del equipo, costos y requisitos de usuario con cada operador y tus asesores.',
              'Consider Zona Franca del Plata in Colonia del Sacramento. In Montevideo compare WTC Free Zone, Aguada Park and Zonamerica. Request quotes for the same team size and review connectivity, commuting, costs and user requirements with each operator and your advisers.',
              'Em Colonia del Sacramento, considere a Zona Franca del Plata. Em Montevidéu, compare WTC Free Zone, Aguada Park e Zonamerica. Peça propostas para o mesmo número de postos e verifique conectividade, acesso, custos e requisitos com cada operador e seus assessores.',
            )}
          </p>
          <div className="business-links">
            {zones.map(([title, city, url]) => ext(title + ' · ' + city, url))}
          </div>
        </div>
      </PreviewCard>
      <div className="discovery-actions">
        {['business', 'startups', 'finance', 'company', 'data'].map((k) =>
          ext(resources[k].title, resources[k].href),
        )}
      </div>
    </div>
  )
}
