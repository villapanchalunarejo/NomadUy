// Topic pages selected from the official language menus of Uruguay XXI and Live in Uruguay.
const sources = {
  live: 'https://www.liveinuruguay.uy',
  xxi: 'https://www.uruguayxxi.gub.uy',
}

const topics = {
  life: [
    'live',
    ['Vivir en Uruguay', 'Living in Uruguay', 'Viver no Uruguai'],
    ['/es/live', '/en/live', '/pt/live'],
  ],
  arrival: [
    'live',
    ['Primeros pasos al llegar', 'First steps on arrival', 'Primeiros passos na chegada'],
    ['/es/arrival', '/en/arrival', '/pt/chegada'],
  ],
  entry: [
    'live',
    ['Requisitos de ingreso', 'Entry requirements', 'Requisitos de entrada'],
    ['/es/requisitosdeingreso', '/en/entryrequirements', '/pt/requisitos-de-entrada'],
  ],
  papers: [
    'live',
    ['Trámites de ingreso', 'Entry procedures', 'Trâmites de entrada'],
    ['/es/entry-procedures', '/en/entry-procedures', '/pt/entry-procedures'],
  ],
  remote: [
    'live',
    ['Nómades digitales', 'Digital nomads', 'Nômades digitais'],
    ['/es/digital-nomads', '/en/digital-nomads', '/pt/digital-nomads'],
  ],
  taxhome: [
    'live',
    ['Residencia fiscal', 'Tax residency', 'Residência fiscal'],
    ['/es/tax-residence', '/en/tax-residence', '/pt/tax-residence'],
  ],
  health: [
    'live',
    ['Sistema de salud', 'Healthcare system', 'Sistema de saúde'],
    ['/es/health', '/en/health', '/pt/health'],
  ],
  school: [
    'live',
    ['Sistema educativo', 'Education system', 'Sistema educacional'],
    ['/es/education', '/en/education', '/pt/education'],
  ],
  housing: ['live', ['Alojamiento', 'Accommodation', 'Hospedagem'], ['/es/node/50', '/en/node/50', '/pt/node/50']],
  cost: [
    'live',
    ['Costo de vida', 'Cost of living', 'Custo de vida'],
    ['/es/cost-living', '/en/cost-living', '/pt/cost-living'],
  ],
  culture: [
    'live',
    ['Cultura uruguaya', 'Uruguayan culture', 'Cultura uruguaia'],
    ['/es/culture', '/en/culture', '/pt/culture'],
  ],
  spanish: [
    'live',
    ['Aprender español', 'Learning Spanish', 'Aprender espanhol'],
    ['/es/learn-spanish', '/en/learn-spanish', '/pt/learn-spanish'],
  ],
  study: [
    'live',
    ['Estudiar en Uruguay', 'Studying in Uruguay', 'Estudar no Uruguai'],
    ['/es/study', '/en/study', '/pt/study'],
  ],
  degree: [
    'live',
    ['Reválida de estudios', 'Recognition of qualifications', 'Revalidação de estudos'],
    ['/es/revalida-de-estudios', '/en/homologation-studies', '/pt/revalida%C3%A7%C3%A3o-de-estudos'],
  ],
  work: [
    'live',
    ['Trabajar en Uruguay', 'Working in Uruguay', 'Trabalhar no Uruguai'],
    ['/es/trabajar', '/en/work', '/pt/trabalhar'],
  ],
  pay: [
    'live',
    ['Salarios e impuestos', 'Wages and taxes', 'Salários e impostos'],
    [
      '/es/industry-features-and-wage-levels',
      '/en/industry-features-and-wage-levels',
      '/pt/industry-features-and-wage-levels',
    ],
  ],
  labor: [
    'live',
    ['Legislación laboral', 'Employment law', 'Legislação trabalhista'],
    ['/es/labour-legislation', '/en/labour-legislation', '/pt/labour-legislation'],
  ],
  social: [
    'live',
    ['Seguridad social', 'Social security', 'Previdência social'],
    ['/es/social-security', '/en/social-security', '/pt/social-security'],
  ],
  business: [
    'live',
    ['Emprender en Uruguay', 'Starting a business', 'Empreender no Uruguai'],
    ['/es/start-business', '/en/start-business', '/pt/start-business'],
  ],
  support: [
    'live',
    ['Apoyo a emprendedores', 'Support for founders', 'Apoio a empreendedores'],
    ['/es/entrepreneurs', '/en/entrepreneurs', '/pt/entrepreneurs'],
  ],
  startups: [
    'live',
    ['Aceleradoras e incubadoras', 'Accelerators and incubators', 'Aceleradoras e incubadoras'],
    ['/es/accelerators', '/en/accelerators', '/pt/accelerators'],
  ],
  finance: [
    'live',
    ['Financiamiento', 'Funding', 'Financiamento'],
    ['/es/financing', '/en/financing', '/pt/financing'],
  ],
  invest: [
    'live',
    ['Invertir en Uruguay', 'Investing in Uruguay', 'Investir no Uruguai'],
    ['/es/invest', '/en/invest', '/pt/invest'],
  ],
  banks: [
    'xxi',
    ['Bancos', 'Banks', 'Bancos'],
    ['/es/directorio-servicios/bancos-1/', '/en/services-directory/banks-1/', '/pt/diretorio-servicos/bancos-1/'],
  ],
  accounting: [
    'xxi',
    ['Estudios contables e impuestos', 'Accounting and tax firms', 'Contabilidade e impostos'],
    [
      '/es/directorio-servicios/servicios-contables-e-impuestos/',
      '/en/services-directory/accounting-and-tax-services/',
      '/pt/diretorio-servicos/servicios-contables-e-impuestos/',
    ],
  ],
  legal: [
    'xxi',
    ['Servicios jurídicos', 'Legal services', 'Serviços jurídicos'],
    [
      '/es/directorio-servicios/servicios-legales/',
      '/en/services-directory/legal-services/',
      '/pt/diretorio-servicos/servicos-juridicos/',
    ],
  ],
  relocation: [
    'xxi',
    ['Servicios de relocalización', 'Relocation services', 'Serviços de realocação'],
    [
      '/es/directorio-servicios/servicios-de-relocation/',
      '/en/services-directory/relocation-services/',
      '/pt/diretorio-servicos/servicos-de-realocacao/',
    ],
  ],
  hr: [
    'xxi',
    ['Consultoras de recursos humanos', 'HR consultancies', 'Consultorias de RH'],
    [
      '/es/directorio-servicios/servicios-de-rrhh/',
      '/en/services-directory/hr-services/',
      '/pt/diretorio-servicos/servicos-de-rh/',
    ],
  ],
  cowork: [
    'xxi',
    ['Oficinas y coworks', 'Offices and coworking spaces', 'Escritórios e coworkings'],
    [
      '/es/directorio-servicios/oficinas-y-espacios-de-co-work/',
      '/en/services-directory/offices-and-co-working-spaces/',
      '/pt/diretorio-servicos/escritorios-e-espacos-de-coworking/',
    ],
  ],
  insurance: [
    'xxi',
    ['Servicios financieros y seguros', 'Financial services and insurance', 'Serviços financeiros e seguros'],
    [
      '/es/directorio-servicios/servicios-financieros-y-seguros/',
      '/en/services-directory/financial-services-and-insurance/',
      '/pt/diretorio-servicos/servicos-financeiros-e-seguros/',
    ],
  ],
  hire: [
    'xxi',
    ['Guía laboral para empresas', 'Employment guide for businesses', 'Guia trabalhista para empresas'],
    [
      '/es/quiero-invertir/guias-inversor/guia-laboral/',
      '/en/invest/investors-guide/labor-guide/',
      '/pt/quero-investir/guia-do-investidor/guia-de-trabalho/',
    ],
  ],
  company: [
    'xxi',
    ['Cómo abrir una empresa', 'Setting up a company', 'Como abrir uma empresa'],
    [
      '/es/quiero-invertir/guias-inversor/establecer-una-empresa-2026/',
      '/en/invest/investors-guide/set-up-a-company-2026/',
      '/pt/quero-investir/guia-do-investidor/estabelecer-uma-empresa-2026/',
    ],
  ],
  tax: [
    'xxi',
    ['Sistema tributario', 'Tax system', 'Sistema tributário'],
    [
      '/es/quiero-invertir/guias-inversor/sistema-tributario-2026/',
      '/en/invest/investors-guide/tax-system-2026/',
      '/pt/quero-investir/guia-do-investidor/sistema-tributario-de-2026/',
    ],
  ],
  benefits: [
    'xxi',
    ['Incentivos a la inversión', 'Investment incentives', 'Incentivos ao investimento'],
    [
      '/es/quiero-invertir/guias-inversor/regimenes-promocionales-para-la-inversion-2026/',
      '/en/invest/investors-guide/promotional-schemes-for-investment-2026/',
      '/pt/quero-investir/guia-do-investidor/regimes-promocionais-para-o-investimento-2026/',
    ],
  ],
  departments: [
    'xxi',
    ['Informes por departamento', 'Reports by department', 'Relatórios por departamento'],
    [
      '/es/centro-informacion/informes-de-departamentos/',
      '/en/information-center/department-reports/',
      '/pt/centro-informacao/estudos-departamentais/',
    ],
  ],
  sectors: [
    'xxi',
    ['Informes por sector', 'Industry reports', 'Relatórios por setor'],
    [
      '/es/centro-informacion/informes-sectoriales/',
      '/en/information-center/sectors-reports/',
      '/pt/centro-informacao/estudos-setoriais/',
    ],
  ],
  why: [
    'xxi',
    ['Por qué Uruguay', 'Why Uruguay', 'Por que o Uruguai'],
    ['/es/quiero-invertir/por-que-uruguay/', '/en/invest/why-uruguay/', '/pt/quero-investir/por-que-uruguai/'],
  ],
  tech: [
    'xxi',
    ['Industrias tecnológicas', 'Technology industries', 'Indústrias de tecnologia'],
    [
      '/es/quiero-invertir/sector/industrias-tecnologicas/',
      '/en/invest/sector/tech-industries/',
      '/pt/quero-investir/setor/industrias-tecnologicas/',
    ],
  ],
  agro: [
    'xxi',
    ['Agronegocios y alimentos', 'Agribusiness and food', 'Agronegócio e alimentos'],
    [
      '/es/quiero-invertir/sector/agronegocios-y-alimentos/',
      '/en/invest/sector/agribusiness-food/',
      '/pt/quero-investir/setor/agronegocio-e-alimentacao/',
    ],
  ],
  directory: [
    'xxi',
    ['Directorio de servicios al inversor', 'Investor services directory', 'Diretório de serviços ao investidor'],
    ['/es/directorio-servicios/', '/en/services-directory/', '/pt/diretorio-servicos/'],
  ],
  guide: [
    'xxi',
    ['Guía del inversor', 'Investor guide', 'Guia do investidor'],
    [
      '/es/quiero-invertir/guias-inversor/',
      '/en/invest/investors-guide/',
      '/pt/quero-investir/guia-do-investidor/',
    ],
  ],
  data: [
    'xxi',
    ['Centro de información económica', 'Economic information centre', 'Centro de informações econômicas'],
    ['/es/centro-informacion/', '/en/information-center/', '/pt/centro-informacao/'],
  ],
} as const

export type Topic = keyof typeof topics

export function officialResources(locale: string) {
  const i = locale === 'en' ? 1 : locale === 'pt' ? 2 : 0
  return Object.fromEntries(
    Object.entries(topics).map(([key, [site, titles, paths]]) => [
      key,
      {
        href: sources[site] + paths[i],
        title: titles[i],
        source: site === 'live' ? 'Live in Uruguay · Uruguay XXI' : 'Uruguay XXI',
        keywords: 'Uruguay XXI Uruguay 21 ' + titles.join(' '),
      },
    ]),
  )
}
