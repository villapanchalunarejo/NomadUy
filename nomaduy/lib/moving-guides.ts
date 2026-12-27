import type { Topic } from './uruguay-xxi'
import {buyingHome} from './buying-home'
type Copy = [string, string, string]
export const movingGuides: {
  slug: string
  title: Copy
  intro: Copy
  keywords: string
  topics: Topic[]
  related: number[]
  sections: { heading: Copy; body: Copy }[]
  links: [string, string][]
}[] = [
  {
    slug: 'relocalizacion',
    topics: ['relocation', 'housing'],
    related: [1, 5, 9],
    keywords: 'Reubicación relocation softlanding mudanza vivienda familias',
    title: [
      'Servicios de relocalización en Uruguay',
      'Relocation services in Uruguay',
      'Serviços de realocação no Uruguai',
    ],
    intro: [
      'Organizá tu llegada con un plan de vivienda, trámites y adaptación para vos y tu familia. Elegí qué resolver por tu cuenta y dónde pedir acompañamiento.',
      'Plan housing, paperwork and settling in for yourself and your family. Decide what to handle on your own and where to get local support.',
      'Planeje moradia, documentos e adaptação para você e sua família. Escolha o que resolver por conta própria e onde pedir apoio local.',
    ],
    sections: [
      {
        heading: ['Antes de reservar', 'Before you book', 'Antes de reservar'],
        body: [
          'Pasale a tu contacto local las fechas, el presupuesto total de alquiler y dos lugares a los que vas a ir seguido. Pedí una selección de barrios con tiempos de viaje reales a la hora de entrada al trabajo o al colegio.',
          'Share your dates, total rental budget and two places you will visit often. Ask for a neighbourhood shortlist based on travel times during the school or work rush.',
          'Informe datas, orçamento total de aluguel e dois locais que vai frequentar. Peça uma seleção de bairros com tempos de viagem nos horários de entrada no trabalho ou na escola.',
        ],
      },
      {
        heading: [
          'De la estadía temporal al contrato',
          'From a short stay to a lease',
          'Da hospedagem temporária ao contrato',
        ],
        body: [
          'Reservá unos días para visitar viviendas. Compará alquiler, gastos comunes, garantía aceptada y costo de entrada. Si llegás con mascota, pedí por escrito las condiciones antes de señar.',
          'Allow time for viewings. Compare rent, building fees, accepted guarantees and move-in costs. If you have a pet, get the conditions in writing before paying a deposit.',
          'Reserve alguns dias para visitas. Compare aluguel, condomínio, garantias aceitas e custos de entrada. Se tiver pet, confirme as regras por escrito antes de dar um sinal.',
        ],
      },
      {
        heading: ['Qué podemos coordinar', 'How we can help', 'Como podemos ajudar'],
        body: [
          'NomadUY puede armar una agenda de visitas, conectar a tu familia con especialistas y hacer seguimiento después de la mudanza. Pedí el alcance, los honorarios y los gastos de terceros por separado. Si pagará tu empleador, compartile el plan corporativo.',
          'NomadUY can schedule viewings, connect you with specialists and follow up after the move. Ask for a breakdown of scope, fees and third-party costs. If your employer is paying, share our corporate plan.',
          'O NomadUY pode agendar visitas, indicar especialistas e acompanhar a adaptação. Peça escopo, honorários e custos de terceiros separados. Se a empresa pagar, compartilhe o plano corporativo.',
        ],
      },
    ],
    links: [
      ['NomadUY · RR. HH.', '/corporaciones'],
      ['Softlanding', '/servicios#softlanding'],
      ['Vivienda · Housing · Moradia', '/vivir'],
    ],
  },
  {
    slug: 'residencia-para-extranjeros',
    topics: ['papers', 'entry'],
    related: [0, 3, 4],
    keywords: 'migración mercosur papeles visa immigration residência',
    title: [
      'Residencia en Uruguay para extranjeros',
      'Uruguayan residency for foreigners',
      'Residência no Uruguai para estrangeiros',
    ],
    intro: [
      'Cómo identificar la vía de residencia que te corresponde, ordenar los documentos y consultar los requisitos de Migración antes de viajar.',
      'Find the residency route that fits your situation, organise documents and check immigration requirements before travelling.',
      'Identifique a modalidade de residência, organize documentos e consulte as exigências da imigração antes de viajar.',
    ],
    sections: [
      {
        heading: [
          'Elegí la vía según tu situación',
          'Choose a route for your circumstances',
          'Escolha a modalidade adequada',
        ],
        body: [
          'Si sos nacional de un país del Mercosur o asociado, revisá las opciones temporaria y definitiva Mercosur. Si tenés un vínculo con una persona uruguaya, consultá la vía por vínculo. Para otras nacionalidades, revisá los requisitos de la permanente general o la categoría temporal que corresponda.',
          'Nationals of Mercosur and associated countries can check temporary and permanent Mercosur routes. If you have a Uruguayan relative, check whether that relationship qualifies. Otherwise, review general permanent residence or the relevant temporary category.',
          'Para nacionais do Mercosul e países associados, consulte as opções temporária e definitiva Mercosul. Se tiver familiar uruguaio, verifique a modalidade por vínculo. Para outras nacionalidades, consulte a permanente geral ou a categoria temporária aplicável.',
        ],
      },
      {
        heading: [
          'Armá una carpeta por persona',
          'Make a folder for each applicant',
          'Separe uma pasta por pessoa',
        ],
        body: [
          'Anotá los países donde viviste en los últimos cinco años y las fechas. Verificá qué antecedentes, documentos de identidad y constancias de salud pide tu categoría. Si viajan menores, revisá partidas y autorizaciones con antelación.',
          'List where you lived over the past five years and when. Check which background checks, identity documents and health records your category requires. For children, review birth certificates and parental authorisations early.',
          'Anote os países onde morou nos últimos cinco anos e as datas. Confira antecedentes, identidade e comprovantes de saúde exigidos. Para menores, revise certidões e autorizações com antecedência.',
        ],
      },
      {
        heading: [
          'Antes de pedir certificados',
          'Before ordering certificates',
          'Antes de solicitar certidões',
        ],
        body: [
          'Confirmá en la ficha oficial la vigencia, apostilla o legalización y traducción aplicables al país emisor. Revisá también si necesitás visa de ingreso. La residencia fiscal se analiza por separado.',
          'Check validity, apostille or legalisation and translation rules for the issuing country on the official page. Check entry visa requirements separately. Tax residency is a separate determination.',
          'Confira na página oficial a validade, apostila ou legalização e tradução conforme o país emissor. Verifique também o visto de entrada. A residência fiscal exige uma análise separada.',
        ],
      },
    ],
    links: [
      ['Mercosur', 'https://www.gub.uy/tramites/residencia-legal-definitiva-mercosur'],
      ['Mercosur · Temporal', 'https://www.gub.uy/tramites/residencia-legal-temporaria-mercosur'],
      ['Residencia permanente', 'https://www.gub.uy/tramites/residencia-legal-permanente'],
      ['Vínculo uruguayo', 'https://www.gub.uy/tramites/residencia-legal-definitiva-vinculo-uruguayo'],
    ],
  },
  {
    slug: 'costo-de-vida-2027',
    topics: ['cost', 'housing'],
    related: [9, 5, 7],
    keywords: 'presupuesto gastos precios alquiler calculadora rent orçamento',
    title: [
      'Costo de vida en Uruguay 2027',
      'Cost of living in Uruguay in 2027',
      'Custo de vida no Uruguai em 2027',
    ],
    intro: [
      'Calculá cuánto necesitarías al mes en pesos uruguayos. Usá precios de referencia de 2026 y reemplazalos por valores del barrio donde pensás vivir.',
      'Estimate your monthly budget in Uruguayan pesos using 2026 benchmarks. Replace them with quotes for your chosen neighbourhood.',
      'Calcule o orçamento mensal em pesos uruguaios com referências de 2026. Substitua os valores por cotações do bairro onde pretende morar.',
    ],
    sections: [
      {
        heading: ['Dos referencias para empezar', 'Two starting points', 'Duas referências iniciais'],
        body: [
          'En setiembre de 2026 el INE informó un alquiler promedio de $ 22.510 para los contratos vigentes relevados en Uruguay. Una vivienda que sale al mercado hoy puede costar bastante más o menos. En Montevideo, 44 viajes electrónicos de una hora a $ 52 suman $ 2.288.',
          'In September 2026, INE reported average rent of UYU 22,510 across surveyed active leases in Uruguay. New listings can differ substantially. In Montevideo, 44 one-hour electronic fares at UYU 52 total UYU 2,288.',
          'Em setembro de 2026, o INE informou aluguel médio de UYU 22.510 nos contratos vigentes pesquisados no país. Anúncios novos podem variar bastante. Em Montevidéu, 44 viagens eletrônicas de uma hora a UYU 52 somam UYU 2.288.',
        ],
      },
      {
        heading: ['El mes de la mudanza', 'Your first month', 'O mês da mudança'],
        body: [
          'Sumá por separado el alojamiento temporal, la garantía, la comisión si corresponde, las conexiones y los muebles. Para comparar barrios, restá el ahorro de alquiler del gasto extra de transporte y medí también el tiempo de viaje.',
          'Budget separately for temporary housing, a rental guarantee, any agent fee, utility setup and furniture. Compare rent savings against extra transport costs and commuting time.',
          'Separe hospedagem temporária, garantia, eventual comissão, instalações e móveis. Compare a economia de aluguel com o custo adicional de transporte e o tempo de viagem.',
        ],
      },
    ],
    links: [
      [
        'INE · 09/2026',
        'https://www5.ine.gub.uy/documents/Estad%C3%ADsticasecon%C3%B3micas/HTML/IAI/Alquileres/2026/IAI-Alquileres_Setiembre%202026.html',
      ],
      [
        'Montevideo · STM',
        'https://montevideo.gub.uy/tipo/area-tematica/sistema-de-transporte-metropolitano/tarifas-del-transporte-colectivo-urbano',
      ],
    ],
  },
  {
    slug: 'desde-brasil',
    topics: ['papers', 'arrival'],
    related: [1, 2, 6],
    keywords: 'Brasil brasileiros Mercosul mudança fronteira Livramento Rivera',
    title: [
      'Mudarse a Uruguay desde Brasil',
      'Moving to Uruguay from Brazil',
      'Como morar no Uruguai saindo do Brasil',
    ],
    intro: [
      'Prepará la documentación brasileña, el cruce de frontera y los primeros gastos en pesos uruguayos. Incluye enlaces de Migración para ciudadanos de Brasil.',
      'Prepare Brazilian documents, plan your border crossing and budget in Uruguayan pesos. Includes official residency links for Brazilian citizens.',
      'Prepare a documentação brasileira, a travessia da fronteira e os primeiros gastos em pesos uruguaios. Veja as orientações oficiais para brasileiros.',
    ],
    sections: [
      {
        heading: [
          'Si tenés nacionalidad brasileña',
          'For Brazilian citizens',
          'Para quem tem nacionalidade brasileira',
        ],
        body: [
          'Revisá la residencia definitiva Mercosur. Migración informa que los nacionales brasileños están exentos de la tasa de residencia definitiva por reciprocidad. Presupuestá aparte certificados, traslados y otros trámites.',
          'Review permanent Mercosur residence. Uruguay’s immigration authority exempts Brazilian nationals from the permanent residence fee under reciprocity. Budget separately for certificates, travel and other procedures.',
          'Consulte a residência definitiva Mercosul. Por reciprocidade, brasileiros estão isentos da taxa de residência definitiva segundo a imigração uruguaia. Reserve à parte os custos de certidões, deslocamentos e outros trâmites.',
        ],
      },
      {
        heading: ['Documentos y frontera', 'Documents and border crossing', 'Documentos e fronteira'],
        body: [
          'Antes de pagar traducciones, consultá las excepciones para documentos emitidos en Brasil y verificá la apostilla de cada documento. Si cruzás por Rivera y Santana do Livramento, confirmá con Migración dónde registrar el ingreso y guardá la constancia.',
          'Before paying for translations, check exceptions for Brazilian documents and confirm apostille requirements individually. At Rivera and Santana do Livramento, ask immigration where to record your entry and keep proof.',
          'Antes de pagar traduções, confira as exceções para documentos emitidos no Brasil e a exigência de apostila para cada um. Se cruzar por Rivera e Santana do Livramento, confirme com a imigração onde registrar a entrada e guarde o comprovante.',
        ],
      },
      {
        heading: ['Si cobrás en reales', 'If you earn in reais', 'Se você recebe em reais'],
        body: [
          'Pedí a tu banco cuánto recibirías en pesos por una transferencia mensual en reales, después de comisiones. Probá el presupuesto con un tipo de cambio menos favorable antes de elegir alquiler.',
          'Ask your bank how many pesos a monthly transfer in reais would deliver after fees. Stress-test rent with a less favourable exchange rate.',
          'Pergunte ao banco quantos pesos receberia numa transferência mensal em reais após as tarifas. Simule um câmbio menos favorável antes de escolher o aluguel.',
        ],
      },
    ],
    links: [
      ['Mercosul', 'https://www.gub.uy/tramites/residencia-legal-definitiva-mercosur'],
      [
        'Brasil · Migración',
        'https://www.gub.uy/ministerio-interior/comunicacion/publicaciones/preguntas-frecuentes-sobre-residencia-uruguaya/tramite-residencia-tiene',
      ],
      [
        'Perguntas frequentes',
        'https://www.gub.uy/ministerio-interior/comunicacion/publicaciones/perguntas-frequentes-sobre-residencias-uruguai/perguntas-frequentes-11',
      ],
    ],
  },
  {
    slug: 'desde-estados-unidos',
    topics: ['papers', 'health'],
    related: [1, 2, 7],
    keywords: 'USA United States American expats FBI apostille EEUU americanos',
    title: [
      'Mudarse a Uruguay desde Estados Unidos',
      'Moving to Uruguay from the USA',
      'Mudança dos Estados Unidos para o Uruguai',
    ],
    intro: [
      'Planificá antecedentes, apostillas y una primera estadía para elegir barrio y cobertura médica antes de instalarte.',
      'Plan your background checks, apostilles and first stay in Uruguay. Compare neighbourhoods and healthcare before signing a lease.',
      'Planeje antecedentes, apostilas e uma primeira estadia para escolher bairro e cobertura médica antes de se instalar.',
    ],
    sections: [
      {
        heading: [
          'Identificá quién emitió cada documento',
          'Separate federal and state records',
          'Identifique o emissor de cada documento',
        ],
        body: [
          'Revisá primero la categoría de residencia según tu nacionalidad. Si te piden un informe del FBI, consultá la apostilla federal con el Departamento de Estado. Para partidas emitidas por un estado, verificá la autoridad de apostilla de ese estado.',
          'Check the residency category for your citizenship first. If an FBI background check is required, use the U.S. Department of State’s federal apostille instructions. For a state-issued birth certificate, check the issuing state’s apostille authority.',
          'Confira a modalidade de residência conforme sua nacionalidade. Se precisar de antecedentes do FBI, consulte o Departamento de Estado sobre a apostila federal. Para certidões estaduais, verifique a autoridade do estado emissor.',
        ],
      },
      {
        heading: [
          'Organizá los plazos desde la cita hacia atrás',
          'Work backwards from your appointment',
          'Planeje a partir da data do atendimento',
        ],
        body: [
          'Consultá a Migración qué vigencia acepta y cuándo necesitás traducción en Uruguay. Dejá margen para envío y devolución de originales antes de comprar un pasaje sin cambios.',
          'Confirm acceptable document ages and local translation requirements with Uruguay’s immigration authority. Allow for mailing and return of originals before buying a nonrefundable ticket.',
          'Confirme com a imigração a validade dos documentos e a necessidade de tradução no Uruguai. Considere o prazo de envio e devolução dos originais antes de comprar passagem sem remarcação.',
        ],
      },
      {
        heading: ['Probá una semana normal', 'Try an ordinary week', 'Teste uma semana comum'],
        body: [
          'Durante la primera estadía, visitá una mutualista, pedí una cotización y hacé el recorrido al trabajo en hora pico. Compará el alquiler en la moneda del contrato con tus ingresos en dólares y tus gastos en pesos.',
          'During your first stay, visit a local healthcare provider known as a mutualista, request a quote and try the commute at rush hour. Compare the lease currency with your dollar income and peso expenses.',
          'Na primeira estadia, visite uma mutualista, peça uma cotação e faça o trajeto ao trabalho na hora de pico. Compare a moeda do aluguel com sua renda em dólares e as despesas em pesos.',
        ],
      },
    ],
    links: [
      ['Migración', 'https://www.gub.uy/tramites/residencia-legal-permanente'],
      [
        'US Department of State · Apostille',
        'https://travel.state.gov/en/replace-certify/authenticate-documents/apostille-certificate.html',
      ],
      [
        'FBI · US Department of State',
        'https://travel.state.gov/en/international-travel/living-abroad/criminal-records.html?no_redirect=true',
      ],
    ],
  },
  {
    slug: 'colegios-internacionales',
    topics: ['school', 'study'],
    related: [8, 0, 2],
    keywords: 'bilingüe IB international schools colegios Montevideo Punta del Este',
    title: [
      'Colegios internacionales en Uruguay',
      'International schools in Uruguay',
      'Escolas internacionais no Uruguai',
    ],
    intro: [
      'Compará opciones en Montevideo y Punta del Este por idioma, programa, vacantes y costo anual. Prepará una consulta de admisión antes de elegir vivienda.',
      'Compare schools in Montevideo and Punta del Este by language, curriculum, availability and annual cost before choosing a home.',
      'Compare escolas em Montevidéu e Punta del Este por idioma, currículo, vagas e custo anual antes de escolher a moradia.',
    ],
    sections: [
      {
        heading: [
          'Cuatro opciones para investigar',
          'Four schools to explore',
          'Quatro opções para pesquisar',
        ],
        body: [
          'En Montevideo podés consultar The British Schools, Uruguayan American School y el Colegio Alemán. En Punta del Este, International College. Abajo tenés contactos y fichas del Bachillerato Internacional (IB). Confirmá qué programa se ofrece en el grado de tu hijo.',
          'In Montevideo, explore The British Schools, Uruguayan American School and Colegio Alemán. In Punta del Este, consider International College. See contacts and International Baccalaureate (IB) profiles below. Check which programme applies to your child’s year.',
          'Em Montevidéu, conheça The British Schools, Uruguayan American School e Colegio Alemán. Em Punta del Este, consulte o International College. Veja abaixo contatos e fichas do Bacharelado Internacional (IB). Confira o programa da série do seu filho.',
        ],
      },
      {
        heading: [
          'Qué preguntar en la primera llamada',
          'What to ask admissions',
          'O que perguntar à escola',
        ],
        body: [
          'Indicá edad, último curso aprobado, idioma de enseñanza y mes de llegada. Pedí confirmación de cupo, evaluación de ingreso, apoyo de español y calendario. Si hay hermanos, confirmá todas las plazas antes de reservar.',
          'Give the child’s age, last completed grade, language of instruction and arrival month. Ask about places, assessment, Spanish support and term dates. Check availability for siblings before committing.',
          'Informe idade, última série concluída, idioma de ensino e mês de chegada. Pergunte sobre vagas, avaliação, apoio em espanhol e calendário. Confirme vagas para todos os irmãos antes de reservar.',
        ],
      },
      {
        heading: ['Compará el año completo', 'Compare full-year costs', 'Compare o ano inteiro'],
        body: [
          'Sumá matrícula, cuotas, transporte, comedor, uniforme, materiales y exámenes. Pedí los gastos de ingreso por separado para distinguir el primer año de los siguientes.',
          'Add enrolment, tuition, transport, meals, uniforms, materials and exams. Ask for one-time fees separately to distinguish the first year from later years.',
          'Some matrícula, mensalidades, transporte, refeições, uniforme, materiais e provas. Separe taxas de ingresso para comparar o primeiro ano com os seguintes.',
        ],
      },
    ],
    links: [
      ['The British Schools · IB', 'https://www.ibo.org/es/school/000011'],
      ['Uruguayan American School', 'https://www.uas.edu.uy/application-process/?lang=es'],
      ['Colegio Alemán', 'https://www.dsm.edu.uy/contacto/'],
      ['International College · IB', 'https://ibo.org/es/school/060341/'],
    ],
  },
  {
    slug: 'mudarse-con-mascotas',
    topics: ['arrival', 'housing'],
    related: [0, 2, 8],
    keywords: 'perros gatos mascotas dogs cats pets cachorro viagem MGAP',
    title: [
      'Mudarse a Uruguay con mascotas',
      'Moving to Uruguay with pets',
      'Mudança para o Uruguai com pets',
    ],
    intro: [
      'Prepará el viaje de tu perro o gato, los documentos veterinarios y una vivienda que acepte animales. Consultá las reglas según el país de origen.',
      'Plan travel with a dog or cat, veterinary paperwork and pet-friendly housing. Check requirements for your country of origin.',
      'Planeje a viagem do seu cão ou gato, os documentos veterinários e a moradia que aceita pets. Confira as regras para o país de origem.',
    ],
    sections: [
      {
        heading: ['Antes de elegir la fecha', 'Before choosing a date', 'Antes de escolher a data'],
        body: [
          'Consultá la ficha del MGAP con tu veterinario y la autoridad sanitaria del país de salida. Revisá el Certificado Veterinario Internacional (CVI), la identificación, la vacuna antirrábica y los tratamientos antiparasitarios. Para perros, verificá si corresponde prueba de leishmaniosis según el origen.',
          'Review MGAP guidance with your vet and the exporting country’s animal health authority. Check the international veterinary certificate, identification, rabies vaccination and parasite treatment requirements. For dogs, check whether the origin triggers a leishmaniasis test.',
          'Consulte as regras do MGAP com o veterinário e a autoridade sanitária de saída. Confira o Certificado Veterinário Internacional (CVI), identificação, vacina antirrábica e tratamentos antiparasitários. Para cães, verifique a exigência de exame de leishmaniose conforme a origem.',
        ],
      },
      {
        heading: ['El trayecto importa', 'The route matters', 'O trajeto importa'],
        body: [
          'Anotá cada escala y consultá al transportista por cupos, medidas del canil y condiciones para cabina o bodega. Para otras especies, verificá con el MGAP si se necesita autorización previa antes de comprar el pasaje.',
          'List each stop and ask the carrier about availability, crate dimensions and cabin or hold restrictions. For other species, check whether MGAP requires advance approval before booking.',
          'Liste as escalas e consulte a transportadora sobre vagas, dimensões da caixa e condições de cabine ou porão. Para outras espécies, consulte a autorização prévia do MGAP antes de comprar a passagem.',
        ],
      },
      {
        heading: ['La primera semana', 'The first week', 'A primeira semana'],
        body: [
          'Confirmá por escrito la política de mascotas de la vivienda temporal y del edificio. Ubicá una veterinaria cercana y una guardería para los días de visitas o trámites.',
          'Get the temporary rental and building pet policies in writing. Find a nearby vet and daycare for days filled with appointments or home viewings.',
          'Confirme por escrito as regras da hospedagem e do prédio. Localize uma clínica veterinária e uma creche para os dias de visitas ou trâmites.',
        ],
      },
    ],
    links: [
      [
        'MGAP · CVI',
        'https://www.gub.uy/ministerio-ganaderia-agricultura-pesca/comunicacion/publicaciones/informacion-para-personas-viajan-mascotas/informacion-para-personas-0',
      ],
      ['MGAP · Trámite', 'https://www.gub.uy/tramites/solicitud-ingreso-mascotas-uruguay?min=true'],
      ['NomadUY · Mascotas / Pets', '/servicios#mascotas'],
    ],
  },
  {
    slug: 'jubilarse',
    topics: ['health', 'cost'],
    related: [1, 2, 9],
    keywords: 'retiro jubilados pensionistas retirement retire aposentadoria',
    title: ['Jubilarse en Uruguay', 'Retiring in Uruguay', 'Morar no Uruguai na aposentadoria'],
    intro: [
      'Evaluá dónde vivir, cómo acceder a servicios de salud y qué consultar sobre el cobro de una jubilación del exterior.',
      'Compare locations, healthcare access and practical questions about receiving a pension from abroad in Uruguay.',
      'Compare cidades, acesso à saúde e os passos para receber uma aposentadoria do exterior no Uruguai.',
    ],
    sections: [
      {
        heading: [
          'Si ya cobrás una jubilación',
          'If you already receive a pension',
          'Se já recebe aposentadoria',
        ],
        body: [
          'Consultá a tu organismo pagador si permite cobro desde Uruguay, qué prueba de vida exige y cómo actualizar tu domicilio. Pedí una simulación bancaria del importe neto disponible en pesos.',
          'Ask your pension provider about payments to Uruguay, proof of life and address updates. Request a bank estimate of the amount you would receive in pesos after fees.',
          'Confirme com a entidade pagadora o recebimento no Uruguai, a prova de vida e a atualização de endereço. Peça ao banco uma simulação do valor líquido em pesos.',
        ],
      },
      {
        heading: [
          'Si trabajaste en varios países',
          'If you worked in several countries',
          'Se trabalhou em vários países',
        ],
        body: [
          'Reuní tu historia laboral por país y consultá al BPS qué convenio podría aplicar. Verificá por separado tu residencia, la cobertura médica y el tratamiento fiscal con los organismos o profesionales correspondientes.',
          'Collect employment records by country and ask BPS which agreement may apply. Check residency, healthcare and tax treatment separately with the relevant authorities or advisers.',
          'Reúna o histórico profissional por país e pergunte ao BPS qual acordo pode se aplicar. Verifique separadamente residência, cobertura médica e tributação com os órgãos ou profissionais responsáveis.',
        ],
      },
      {
        heading: [
          'Probá el barrio fuera de temporada',
          'Try the neighbourhood off-season',
          'Teste o bairro fora de temporada',
        ],
        body: [
          'Compará Montevideo, Colonia y la costa de Maldonado con la misma rutina. Medí el trayecto a farmacia, consulta médica y supermercado sin auto. Pedí una cotización de cobertura con condiciones de ingreso, copagos y atención de urgencia.',
          'Try the same routine in Montevideo, Colonia and coastal Maldonado. Time the trip to a pharmacy, clinic and supermarket without a car. Ask health providers for enrolment terms, copays and emergency coverage.',
          'Compare Montevidéu, Colonia e o litoral de Maldonado com a mesma rotina. Cronometre o trajeto até farmácia, clínica e supermercado sem carro. Peça condições de adesão, coparticipação e atendimento de urgência.',
        ],
      },
    ],
    links: [
      ['BPS · Convenios', 'https://www.bps.gub.uy/12610/conveniosinternacionales.html'],
      ['Comprar vivienda · Buying a home · Comprar imóvel', '/vivir-en-uruguay/comprar-vivienda'],
      [
        'BPS · Servicios del exterior',
        'https://www.bps.gub.uy/10003/tramites-jubilatorios-y-reconocimiento-de-servicios-del-exterior.html',
      ],
      ['Migración', 'https://www.gub.uy/tramites/residencia-legal-permanente'],
    ],
  },
  {
    slug: 'vivir-con-hijos',
    topics: ['school', 'health'],
    related: [5, 2, 0],
    keywords: 'niños escuela hijos kids families crianças filhos família',
    title: ['Vivir en Uruguay con hijos', 'Living in Uruguay with children', 'Morar no Uruguai com filhos'],
    intro: [
      'Planificá la escuela, la vivienda y las actividades de tus hijos con una agenda para antes de viajar, la llegada y el primer mes.',
      'Plan school, housing and family activities before travelling, on arrival and during your first month in Uruguay.',
      'Planeje escola, moradia e atividades dos filhos antes da viagem, na chegada e no primeiro mês no Uruguai.',
    ],
    sections: [
      {
        heading: ['Antes del viaje', 'Before the move', 'Antes da viagem'],
        body: [
          'Pedí a la escuela de origen informes y certificados del último curso. Revisá la guía de ANEP para estudiantes migrantes y consultá qué documentación corresponde según edad y nivel. Si eligen educación privada, confirmá vacante y calendario.',
          'Request school reports and certificates from the last completed year. Check ANEP’s migrant enrolment guide for the child’s age and level. For private schools, confirm places and dates.',
          'Solicite históricos e certificados do último ano. Consulte o guia da ANEP para estudantes migrantes e verifique os documentos por idade e etapa. Em escolas privadas, confirme vaga e calendário.',
        ],
      },
      {
        heading: ['La semana de llegada', 'Arrival week', 'Na semana da chegada'],
        body: [
          'Probá el recorrido casa, escuela y trabajo en horario real. Preguntá quién puede retirar a los niños, qué pasa los días sin clase y dónde queda la guardia pediátrica de tu prestador.',
          'Test the home, school and work commute at the actual times. Ask about authorised pickup, childcare on days off and your provider’s nearest paediatric emergency service.',
          'Teste o trajeto entre casa, escola e trabalho nos horários reais. Confira quem pode buscar as crianças, como cobrir dias sem aula e onde fica o pronto atendimento pediátrico.',
        ],
      },
      {
        heading: ['El primer mes', 'The first month', 'No primeiro mês'],
        body: [
          'Elegí con cada hijo una actividad semanal cerca de casa para volver a ver a los mismos compañeros. A las cuatro semanas, consultá a la escuela cómo va la adaptación y ajustá la rutina familiar.',
          'Let each child choose a weekly activity near home where they can meet the same group regularly. After four weeks, ask the school how they are settling in and adjust the routine.',
          'Escolha com cada filho uma atividade semanal perto de casa para encontrar o mesmo grupo. Após quatro semanas, converse com a escola sobre adaptação e ajuste a rotina.',
        ],
      },
    ],
    links: [
      [
        'ANEP',
        'https://www.anep.edu.uy/guia-para-inscripcion-de-personas-migrantes-al-sistema-educativo-publico',
      ],
      ['NomadUY · Comunidad', '/comunidad'],
      ['NomadUY · Barrios', '/vivir'],
    ],
  },
  {
    slug: 'autos-y-electricos',
    topics: ['life', 'cost'],
    related: [2, 0, 8],
    keywords: 'nafta eléctricos UTE patente seguro cars vehicles EV carros elétricos',
    title: [
      'Cuánto cuesta tener un auto en Uruguay',
      'The cost of owning a car in Uruguay',
      'Quanto custa ter um carro no Uruguai',
    ],
    intro: [
      'Compará 30 modelos a nafta, híbridos y eléctricos. Calculá el gasto mensual y anual con patente, seguro, combustible o carga en casa y en ruta.',
      'Compare 30 petrol, hybrid and electric models. Estimate monthly and annual costs including tax, insurance, fuel or charging at home and on the road.',
      'Compare 30 modelos a gasolina, híbridos e elétricos. Calcule os gastos mensais e anuais com imposto, seguro, combustível ou recarga em casa e na estrada.',
    ],
    sections: [
      {
        heading: ['Compará el mismo recorrido', 'Compare the same trip', 'Compare o mesmo trajeto'],
        body: [
          'Mantené los kilómetros mensuales iguales al cambiar de modalidad. Para un eléctrico, verificá si podés cargar en el garaje y cuántas veces al mes usarías la red pública. Para un usado, sumá una revisión antes de comprar.',
          'Keep monthly distance constant when switching modes. For an EV, check garage charging access and how many public sessions you would need per month. Include a pre-purchase inspection for a used car.',
          'Mantenha a mesma quilometragem mensal ao mudar de modalidade. Para um elétrico, confira a recarga na garagem e quantas sessões públicas faria por mês. Inclua uma vistoria antes de comprar um usado.',
        ],
      },
    ],
    links: [],
  },
{
  "slug": "numero-estados-unidos-sms",
  "topics": [
    "arrival"
  ],
  "related": [
    0,
    2,
    5
  ],
  "keywords": "US USA EEUU Estados Unidos SMS OTP 2FA verification bank banking phone number VNumber 011Global Tello T-Mobile VoIP wifi calling portabilidad número estadounidense telefone americano códigos verificación bancos",
  "title": [
    "Cómo mantener tu número de EE. UU. y recibir códigos viviendo en Uruguay",
    "Keep your US number and receive verification codes in Uruguay",
    "Como manter seu número dos EUA e receber códigos no Uruguai"
  ],
  "intro": [
    "Compará VNumber, Tello y mantener tu operador actual para conservar el acceso a cuentas que usan SMS. Qué comprobar antes de mudarte y cómo preparar una alternativa.",
    "Compare VNumber, Tello and keeping your current carrier for accounts that use SMS verification. What to check before moving and how to set up a backup.",
    "Compare VNumber, Tello e a manutenção da sua operadora para contas que usam verificação por SMS. O que conferir antes da mudança e como preparar uma alternativa."
  ],
  "sections": [
    {
      "heading": [
        "Por qué conviene planificarlo",
        "Why plan ahead",
        "Por que planejar antes"
      ],
      "body": [
        "Si un banco u otra cuenta envía códigos al número estadounidense que tenés registrado, darlo de baja puede complicar el acceso. No todas las instituciones usan SMS ni aplican las mismas reglas a números VoIP. Confirmá los métodos admitidos en cada cuenta: una línea local uruguaya o una eSIM solo de datos no conserva por sí sola tu número de EE. UU.",
        "If a bank or other account sends codes to your registered US number, cancelling it can make access harder. Institutions differ in their use of SMS and acceptance of VoIP numbers. Check each account’s supported methods: a Uruguayan line or data-only travel eSIM does not by itself preserve your US number.",
        "Se um banco ou outra conta envia códigos ao número americano cadastrado, cancelar a linha pode dificultar o acesso. As instituições têm regras diferentes sobre SMS e números VoIP. Confira os métodos aceitos em cada conta: uma linha uruguaia ou um eSIM de viagem só de dados não mantém, por si só, seu número dos EUA."
      ]
    },
    {
      "heading": [
        "VNumber: número estadounidense por aplicación",
        "VNumber: a US number through an app",
        "VNumber: número americano por aplicativo"
      ],
      "body": [
        "VNumber, de 011Global, se presenta como una línea móvil estadounidense no VoIP para recibir códigos desde el exterior mediante su aplicación. Es información del proveedor, no una prueba independiente de NomadUY. Antes de pagar, confirmá si podés conservar tu número, recibir SMS de tu institución y recuperar el acceso si perdés el teléfono.",
        "VNumber, by 011Global, describes its service as a non-VoIP US mobile line for receiving codes abroad through its app. This is the provider’s claim, not an independent NomadUY test. Before paying, confirm number retention, SMS support for your institution and account recovery if you lose your phone.",
        "A VNumber, da 011Global, apresenta o serviço como uma linha móvel americana não VoIP para receber códigos no exterior pelo aplicativo. É uma informação do fornecedor, não um teste independente do NomadUY. Antes de pagar, confirme a manutenção do número, o recebimento de SMS da sua instituição e a recuperação de acesso se perder o celular."
      ]
    },
    {
      "heading": [
        "Tello: SIM o eSIM con SMS por Wi-Fi",
        "Tello: SIM or eSIM with texts over Wi-Fi",
        "Tello: SIM ou eSIM com SMS por Wi-Fi"
      ],
      "body": [
        "Tello documenta el uso de Wi-Fi Calling y mensajes en el exterior, incluidos códigos de verificación. Revisá compatibilidad del equipo, activación, portabilidad y requisitos de configuración antes de viajar. La app My Tello para llamadas no equivale a configurar los SMS por Wi-Fi del teléfono. Probá tus cuentas con la línea elegida.",
        "Tello documents Wi-Fi Calling and texting abroad, including verification codes. Check device compatibility, activation, number porting and setup requirements before travelling. The My Tello calling app is not the same as setting up your phone’s Wi-Fi texting. Test your accounts with the chosen line.",
        "A Tello documenta chamadas e SMS por Wi-Fi no exterior, incluindo códigos de verificação. Confira compatibilidade, ativação, portabilidade e configuração antes de viajar. O aplicativo My Tello para chamadas não substitui a configuração de SMS por Wi-Fi do celular. Teste suas contas com a linha escolhida."
      ]
    },
    {
      "heading": [
        "Conservar tu operador actual: T-Mobile y otras compañías",
        "Keep your current carrier: T-Mobile and other networks",
        "Manter sua operadora: T-Mobile e outras empresas"
      ],
      "body": [
        "También podés consultar si tu plan actual permite llamadas y SMS por Wi-Fi desde Uruguay. T-Mobile publica instrucciones y condiciones para esa función. Preguntá por uso prolongado fuera de EE. UU., costos, roaming y activación previa. Tener Wi-Fi Calling no garantiza que todos los bancos envíen códigos ni que cualquier plan admita vivir en el exterior.",
        "Ask whether your current plan supports Wi-Fi calls and texts from Uruguay. T-Mobile publishes instructions and conditions for this feature. Check extended overseas use, charges, roaming and any activation needed before departure. Wi-Fi Calling does not guarantee delivery from every bank or mean every plan permits living abroad.",
        "Consulte se seu plano atual permite chamadas e SMS por Wi-Fi a partir do Uruguai. A T-Mobile publica instruções e condições desse recurso. Confira uso prolongado no exterior, tarifas, roaming e ativação prévia. Wi-Fi Calling não garante códigos de todos os bancos nem significa que qualquer plano permita morar fora dos EUA."
      ]
    },
    {
      "heading": [
        "Checklist antes de cancelar o portar tu línea",
        "Before cancelling or porting your line",
        "Antes de cancelar ou portar sua linha"
      ],
      "body": [
        "Revisá en qué cuentas figura ese número y probá el inicio de sesión y la recuperación. No canceles la línea antes de completar una portabilidad si querés conservarla. Guardá los datos necesarios para transferirla, verificá que el teléfono esté liberado y configurá un método alternativo cuando la institución lo permita: app autenticadora, passkey o códigos de respaldo. No compartas códigos ni contraseñas con intermediarios.",
        "List accounts using that number and test sign-in and recovery. If keeping it, do not cancel your line before a number transfer completes. Keep the transfer details, check your phone is unlocked and set up another method where supported: an authenticator app, passkey or backup codes. Never share passwords or verification codes with intermediaries.",
        "Liste as contas vinculadas ao número e teste o acesso e a recuperação. Para mantê-lo, não cancele a linha antes de concluir a portabilidade. Guarde os dados de transferência, confira se o celular está desbloqueado e configure outro método quando disponível: aplicativo autenticador, passkey ou códigos de recuperação. Não compartilhe senhas nem códigos com intermediários."
      ]
    },
    {
      "heading": [
        "Cómo elegir y qué verificamos",
        "How to choose and what we checked",
        "Como escolher e o que verificamos"
      ],
      "body": [
        "Compará costo total, renovación, cancelación, soporte, privacidad, portabilidad y recuperación de la cuenta. Consultá directamente con tu banco y probá antes de depender del servicio. La aceptación puede cambiar y no garantizamos compatibilidad universal. Revisión documental: 16 de diciembre de 2026, con fuentes oficiales enlazadas abajo. Estos enlaces no contienen códigos de afiliación ni implican un acuerdo comercial confirmado con NomadUY.",
        "Compare total cost, renewal, cancellation, support, privacy, number portability and account recovery. Check directly with your bank and test before relying on a service. Acceptance can change; universal compatibility is not guaranteed. Documentation reviewed on 16 December 2026 using the official sources below. These links contain no affiliate codes and do not imply a confirmed commercial partnership with NomadUY.",
        "Compare custo total, renovação, cancelamento, suporte, privacidade, portabilidade e recuperação da conta. Consulte seu banco e teste antes de depender do serviço. A aceitação pode mudar; não garantimos compatibilidade universal. Revisão documental em 16 de dezembro de 2026, com fontes oficiais abaixo. Os links não contêm códigos de afiliado nem indicam parceria comercial confirmada com o NomadUY."
      ]
    }
  ],
  "links": [
    [
      "VNumber · US mobile number",
      "https://lp.vnumber.com/en/usa-number"
    ],
    [
      "Tello · US number abroad",
      "https://tello.com/us_phone_number_for_abroad/"
    ],
    [
      "T-Mobile · Wi-Fi Calling",
      "https://www.t-mobile.com/support/coverage/wi-fi-calling-from-t-mobile"
    ],
    [
      "Chip y eSIM · SIM and eSIM · Chip e eSIM",
      "/guias/primeras-48h#fase-1"
    ],
    [
      "Bancos · Banking · Bancos",
      "/guias/primeras-48h#fase-2"
    ]
  ]
}
]
movingGuides.push(buyingHome)
export const movingPath = (slug: string) => '/vivir-en-uruguay/' + slug
