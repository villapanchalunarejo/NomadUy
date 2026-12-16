export const supportPlans = {
  llamada: ['Llamada gratuita de 20 minutos', 'Free 20-minute call', 'Conversa gratuita de 20 minutos'],
  exploracion: [
    'Visita exploratoria de 2 días en Uruguay',
    '2-day exploratory visit to Uruguay',
    'Visita exploratória de 2 dias no Uruguai',
  ],
  acompanamiento: [
    'Acompañamiento durante tus primeros 90 días',
    'Support for your first 90 days',
    'Acompanhamento nos primeiros 90 dias',
  ],
} as const

export const options = {
  services: [
    ['Residencia legal y visas', 'Legal residency and visas', 'Residência legal e vistos'],
    [
      'Relocalización y elección de ciudad',
      'Relocation and choosing a city',
      'Realocação e escolha da cidade',
    ],
    ['Alquileres, vivienda y garantías', 'Rentals, housing and guarantees', 'Aluguel, moradia e garantias'],
    ['Colegios y educación', 'Schools and education', 'Escolas e educação'],
    ['Búsqueda de empleo', 'Job search', 'Busca de emprego'],
    ['Salud y cobertura médica', 'Healthcare and insurance', 'Saúde e cobertura médica'],
    [
      'Apertura de empresas y emprendimientos',
      'Company formation and entrepreneurship',
      'Abertura de empresas e empreendedorismo',
    ],
    [
      'Softlanding empresarial y dirección fiscal',
      'Business relocation and registered address',
      'Instalação de empresas e endereço fiscal',
    ],
    ['Residencia fiscal y contabilidad', 'Tax residency and accounting', 'Residência fiscal e contabilidade'],
    ['Asistencia jurídica y notarial', 'Legal and notarial services', 'Serviços jurídicos e notariais'],
    ['Bancos y apertura de cuentas', 'Banking and opening accounts', 'Bancos e abertura de contas'],
    [
      'Gestoría, documentos y traducciones',
      'Paperwork, documents and translation',
      'Trâmites, documentos e traduções',
    ],
    [
      'Comunidad, eventos e integración',
      'Community, events and settling in',
      'Comunidade, eventos e integração',
    ],
    [
      'Otra consulta o ayuda para elegir',
      'Other requests or help deciding',
      'Outra consulta ou ajuda para escolher',
    ],
    ...Object.values(supportPlans),
  ],
  reasons: [
    [
      'Cambiar de país o empezar otra etapa',
      'Relocation or a fresh start',
      'Mudar de país ou começar uma nova etapa',
    ],
    ['Jubilación o retiro', 'Retirement', 'Aposentadoria'],
    ['Trabajo remoto o vida nómade', 'Remote work or digital nomad life', 'Trabalho remoto ou vida nômade'],
    [
      'Tener un plan B · Por si se pudre todo',
      'Have a plan B · Just in case it all goes south',
      'Ter um plano B · Vai que dá ruim',
    ],
    ['Planificación fiscal', 'Tax planning', 'Planejamento tributário'],
    [
      'Calidad de vida para mi familia',
      'Quality of life for my family',
      'Qualidade de vida para minha família',
    ],
    ['Emprender, invertir o abrir una empresa', 'Start a business or invest', 'Empreender ou investir'],
    ['Empleo o estudios', 'Work or study', 'Emprego ou estudos'],
    [
      'Otro motivo o ya vivo en Uruguay',
      'Another reason or already living in Uruguay',
      'Outro motivo ou já moro no Uruguai',
    ],
  ],
  duration: [
    ['Hasta 3 meses', 'Up to 3 months', 'Até 3 meses'],
    ['Más de 3 y hasta 12 meses', 'Over 3 to 12 months', 'Mais de 3 até 12 meses'],
    ['Más de un año', 'More than a year', 'Mais de um ano'],
    ['Permanente', 'Permanently', 'Permanente'],
    ['A definir', 'Undecided', 'A definir'],
  ],
  household: [
    ['Por mi cuenta', 'On my own', 'Só eu'],
    ['En pareja', 'With my partner', 'Em casal'],
    ['Familia con hijos', 'Family with children', 'Família com filhos'],
    ['Con otros familiares', 'With other relatives', 'Com outros familiares'],
    ['Otra situación', 'Other', 'Outra situação'],
  ],
  timing: [
    ['Ya estoy en Uruguay', 'Already in Uruguay', 'Já estou no Uruguai'],
    ['En los próximos 3 meses', 'Within 3 months', 'Nos próximos 3 meses'],
    ['Entre 3 y 12 meses', 'In 3 to 12 months', 'Entre 3 e 12 meses'],
    ['En más de un año', 'In over a year', 'Daqui a mais de um ano'],
    ['Estoy explorando', 'Just exploring', 'Estou pesquisando'],
  ],
  language: [
    ['Español', 'Spanish', 'Espanhol'],
    ['Inglés', 'English', 'Inglês'],
    ['Portugués', 'Portuguese', 'Português'],
  ],
  channel: [
    ['Correo electrónico', 'Email', 'E-mail'],
    ['WhatsApp', 'WhatsApp', 'WhatsApp'],
  ],
} as const
