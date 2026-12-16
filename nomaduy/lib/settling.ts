export const healthPath = '/vivir/salud'
export const guidePath = '/guias/salud-mutualistas'
export const rentPath = '/guias/encontrar-apartamento'
export const healthTitle = ['Salud en Uruguay', 'Healthcare in Uruguay', 'Saúde no Uruguai']
export const rentTitle = ['Cómo alquilar en Uruguay', 'How to rent in Uruguay', 'Como alugar no Uruguai']
export const healthSummary = [
  'Compará ASSE, mutualistas y seguros privados. Consultá opciones en tu departamento y estimá el gasto mensual de tu hogar.',
  'Compare ASSE, mutualistas and private insurance. Check local providers and estimate monthly household costs.',
  'Compare ASSE, mutualistas e seguros privados. Consulte opções no seu departamento e estime os gastos mensais da família.',
]
export const rentSummary = [
  'Desde un alojamiento temporal hasta tu contrato de alquiler. Compará garantías, requisitos y costos de entrada.',
  'From temporary accommodation to a lease. Compare rental guarantees, requirements and upfront costs.',
  'Da hospedagem temporária ao contrato de aluguel. Compare garantias, requisitos e gastos iniciais.',
]
export const compareURL = 'https://atuservicio.uy/'
export const priceURL =
  'https://www.gub.uy/ministerio-salud-publica/politica-y-gestion/sistema-nacional-integrado-salud/regulacion-de-precios'
export const mobile = [
  ['SEMM', 'https://www.semm.com.uy/contacto/'],
  ['UCM', 'https://www.ucm.com.uy/contactanos'],
  ['SUAT', 'https://www.suat.com.uy/contacto/'],
  ['Cardiomóvil · Maldonado', 'https://www.cardiomovil.com.uy/contacto/'],
]
type Topic = [string, string[], string[], string[][]]
export const healthTopics: Topic[] = [
  [
    'snis',
    ['Cómo funciona el sistema de salud', 'How the health system works', 'Como funciona o sistema de saúde'],
    [
      'El Sistema Nacional Integrado de Salud (SNIS) reúne prestadores públicos y privados. El Fondo Nacional de Salud (Fonasa) financia el Seguro Nacional de Salud. Para atenderte necesitás identificar tu prestador y tu fecha de alta. Consultá en el BPS si tenés cobertura y qué familiares están registrados.',
      'The national health system (SNIS) brings public and private providers together. Fonasa funds national health insurance. Check your provider and start date, then confirm which family members are covered with the social security agency (BPS).',
      'O sistema nacional de saúde (SNIS) reúne prestadores públicos e privados. O Fonasa financia o Seguro Nacional de Saúde. Confira no BPS qual é o seu prestador, a data de início e quais familiares estão cadastrados.',
    ],
    [
      ['BPS · Fonasa', 'https://www.bps.gub.uy/10310/fondo-nacional-de-salud-fonasa.html'],
      [
        'BPS · Afiliación',
        'https://www.bps.gub.uy/6120/1/innova.front/afiliacion-al-prestador-de-salud.html',
      ],
    ],
  ],
  [
    'afiliacion',
    [
      'Cómo acceder si venís del exterior',
      'Getting covered as a newcomer',
      'Acesso para quem vem do exterior',
    ],
    [
      'Si venís de visita, revisá el seguro de viaje, la red local y cómo pedir asistencia. Si te instalás, reuní identificación, constancia de residencia o de trámite e ingresos del hogar, según tu situación. ASSE ofrece afiliación gratuita según requisitos, por Fonasa o por cuota, incluso para no residentes en esta última modalidad. Confirmá qué documentos acepta antes de ir.',
      'For short visits, check your travel policy, local network and assistance number. If moving, ask which identity, residency or pending application documents and household income records you need. ASSE offers free enrollment subject to eligibility, Fonasa coverage or a monthly fee option also available to nonresidents.',
      'Em viagem, confirme a rede e a assistência do seguro. Para morar no país, consulte os comprovantes de identidade, residência ou processo em andamento e renda familiar exigidos. A ASSE oferece filiação gratuita conforme os requisitos, via Fonasa ou mediante mensalidade, inclusive para não residentes nesta última modalidade.',
    ],
    [
      ['ASSE · Gub.uy', 'https://www.gub.uy/tramites/afiliacion-asse'],
      ['ASSE · Afiliaciones', 'https://www.asse.com.uy/contenido/Lugares-para-afiliarse-5333'],
    ],
  ],
  [
    'trabajo',
    [
      'Empleo, trabajo independiente y jubilación',
      'Employees, self-employment and retirement',
      'Emprego, trabalho autônomo e aposentadoria',
    ],
    [
      'Si trabajás en relación de dependencia, confirmá el alta con tu empleador y BPS. Si facturás por tu cuenta, verificá qué aportes y condiciones corresponden a tu actividad. Si cobrás una jubilación del exterior, consultá si te da cobertura local antes de contar con ella. Revisá la situación de tu pareja y tus hijos por separado.',
      'Employees should check enrollment with their employer and BPS. If self-employed, confirm contribution rules for your activity. Ask whether a foreign pension entitles you to local care before relying on it. Check each dependent separately.',
      'Se tem emprego formal, confirme a inscrição com a empresa e o BPS. Autônomos devem verificar contribuições e requisitos da atividade. Confirme se a aposentadoria do exterior dá direito à cobertura local. Verifique a situação de cada dependente.',
    ],
    [['BPS', 'https://www.bps.gub.uy/6120/1/innova.front/afiliacion-al-prestador-de-salud.html']],
  ],
  [
    'mutualistas',
    ['ASSE y mutualistas', 'ASSE and mutualistas', 'ASSE e mutualistas'],
    [
      'ASSE es el prestador público. Las mutualistas son instituciones de asistencia médica colectiva. Compará policlínicas cercanas, urgencias, tiempos de espera y tickets. Si pagás de forma particular, pedí el valor de la cuota para tu edad y las condiciones de ingreso.',
      'ASSE is the public provider. Mutualistas are collective healthcare institutions. Compare local clinics, urgent care, waiting times and copays. If paying privately, request age-specific fees and enrollment conditions.',
      'A ASSE é o prestador público. Mutualistas são instituições de assistência médica coletiva. Compare policlínicas, urgências, espera e coparticipações. Para adesão particular, peça mensalidades por idade e condições de ingresso.',
    ],
    [
      ['ASSE', 'https://www.asse.com.uy/'],
      ['Médica Uruguaya', 'https://www.medicauruguaya.com.uy/'],
      ['Asociación Española', 'https://www.asesp.com.uy/'],
      ['CASMU', 'https://casmu.com.uy/valores-de-tasas-y-tickets/'],
      ['Hospital Evangélico', 'https://www.hospitalevangelico.com.uy/'],
      ['Círculo Católico', 'https://www.circulocatolico.com.uy/'],
    ],
  ],
  [
    'seguros',
    ['Seguros privados integrales', 'Comprehensive private insurance', 'Seguros privados integrais'],
    [
      'Pedí cotizaciones para las mismas personas y compará cartilla, internación, atención fuera de tu ciudad, exclusiones y períodos de espera. Preguntá si podés aplicar aportes Fonasa y cuánto quedaría a tu cargo.',
      'Request quotes for the same household. Compare networks, hospitalization, out-of-town care, exclusions and waiting periods. Ask whether Fonasa contributions can be applied and what you would pay.',
      'Peça orçamentos para as mesmas pessoas. Compare rede, internação, atendimento fora da cidade, exclusões e carências. Pergunte se as contribuições Fonasa podem ser usadas e qual valor fica a seu cargo.',
    ],
    [
      ['Hospital Británico', 'https://www.hospitalbritanico.org.uy/'],
      ['BlueCross & BlueShield', 'https://www1.bcbsu.com.uy/preguntas-frecuentes/'],
      ['MP', 'https://www.mp.com.uy/'],
      ['SUMMUM', 'https://summum.com.uy/planes/'],
    ],
  ],
  [
    'moviles',
    ['Emergencias móviles', 'Mobile emergency services', 'Emergências móveis'],
    [
      'Consultá si tu plan incluye atención a domicilio, en qué zona y cómo se coordinan los traslados. Si contratás un servicio móvil adicional, confirmá la cobertura de tu dirección y guardá el teléfono de asistencia. Para urgencias usá el canal de emergencia de tu prestador.',
      'Check home visits, service boundaries and transfers. Before adding a mobile service, verify coverage at your address and save its dispatch number. For urgent care, use your provider’s emergency channel.',
      'Confira atendimento em casa, área de cobertura e remoções. Antes de contratar um serviço móvel, confirme a cobertura no endereço e guarde o telefone de assistência. Em urgências, use o canal de emergência do prestador.',
    ],
    mobile,
  ],
  [
    'costos',
    [
      'Cuotas, tickets, órdenes y estudios',
      'Fees, copays and tests',
      'Mensalidades, coparticipações e exames',
    ],
    [
      'La cuota es mensual. Una orden puede corresponder a una consulta o estudio y un ticket a un medicamento. En julio de 2026 CASMU publicó como referencias $192 para medicina general, $501 para especialista y $465 para medicamento, redondeados en pesos uruguayos. Los descuentos y timbres varían. Pedí siempre el importe final y evitá sumar dos veces los aportes que ya descontaron de tu sueldo.',
      'Fees are monthly. Orders and tickets are charges for visits, tests or medicines. In July 2026 CASMU listed approximately UYU 192 for a GP appointment, 501 for a specialist and 465 for a medication ticket. Discounts and stamp charges vary. Confirm final prices and avoid counting payroll deductions twice.',
      'A mensalidade é fixa por mês. Há cobranças por consultas, exames e medicamentos. Em julho de 2026 o CASMU publicou valores aproximados de 192 pesos uruguaios para clínico geral, 501 para especialista e 465 para medicamento. Confirme descontos e taxas e evite contar duas vezes descontos em folha.',
    ],
    [
      ['MSP · Tickets', priceURL],
      ['CASMU', 'https://casmu.com.uy/valores-de-tasas-y-tickets/'],
    ],
  ],
  [
    'mental',
    ['Salud mental y psicoterapia', 'Mental health and therapy', 'Saúde mental e psicoterapia'],
    [
      'Pedí el canal de ingreso a salud mental de tu prestador. Consultá cómo se solicita una evaluación, las modalidades de psicoterapia, la espera y el copago por sesión.',
      'Ask your provider how to arrange a mental health assessment. Check available therapy formats, waiting times and cost per session.',
      'Pergunte como solicitar avaliação em saúde mental, quais modalidades de psicoterapia estão disponíveis, o prazo e o valor por sessão.',
    ],
    [['MSP', 'https://www.gub.uy/ministerio-salud-publica/salud-mental']],
  ],
  [
    'odontologia',
    ['Odontología', 'Dental care', 'Odontologia'],
    [
      'Consultá qué incluye la atención odontológica y pedí por separado el presupuesto de radiografías, ortodoncia o prótesis.',
      'Check dental coverage and request separate quotes for X-rays, orthodontics and prosthetics.',
      'Confira a cobertura odontológica e peça orçamentos separados para radiografias, ortodontia e próteses.',
    ],
    [],
  ],
  [
    'farmacias',
    ['Farmacias y medicamentos', 'Pharmacies and medicines', 'Farmácias e medicamentos'],
    [
      'Ubicá la farmacia de tu prestador. Para continuar un tratamiento, llevá el nombre del principio activo y consultá con un profesional local por la receta y la disponibilidad.',
      'Locate your provider’s pharmacy. Bring the active ingredient name and ask a local clinician about prescription requirements and availability.',
      'Localize a farmácia do prestador. Leve o nome do princípio ativo e consulte um profissional local sobre receita e disponibilidade.',
    ],
    [
      [
        'MSP · Medicamentos',
        'https://www.gub.uy/ministerio-salud-publica/tramites-y-servicios/servicios/consulta-de-medicamentos',
      ],
    ],
  ],
  [
    'idiomas',
    ['Atención en inglés y portugués', 'Care in English and Portuguese', 'Atendimento em inglês e português'],
    [
      'Al reservar, preguntá si el profesional atiende en tu idioma en esa sede y si hay intérprete en urgencias. Podés escribir “¿Tienen consulta en inglés o portugués en esta policlínica?”.',
      'Confirm the clinician’s language at that branch and ask about interpreters for urgent care. Try “¿Hay atención en inglés en esta policlínica?”.',
      'Confirme o idioma do profissional naquela unidade e pergunte por intérprete na urgência. Use “¿Hay atención en portugués en esta policlínica?”.',
    ],
    [],
  ],
  [
    'familia',
    [
      'Embarazo, maternidad y pediatría',
      'Pregnancy, maternity and pediatrics',
      'Gestação, maternidade e pediatria',
    ],
    [
      'Ubicá la maternidad, la guardia pediátrica y el vacunatorio. Preguntá cómo transferir controles prenatales, registrar al recién nacido y presentar el carné de vacunas del exterior.',
      'Find the maternity unit, pediatric emergency service and vaccination center. Ask about transferring prenatal records, registering a newborn and submitting foreign vaccination records.',
      'Localize maternidade, urgência pediátrica e vacinação. Pergunte como transferir o pré-natal, inscrever o bebê e apresentar a carteira de vacinação do exterior.',
    ],
    [['A Tu Servicio', compareURL]],
  ],
  [
    'mayores',
    ['Personas mayores y cuidados', 'Older adults and care', 'Pessoas idosas e cuidados'],
    [
      'Compará acceso a especialistas, rehabilitación, atención domiciliaria y transporte. Consultá por separado los costos de acompañantes y cuidados de larga duración.',
      'Compare specialists, rehabilitation, home visits and transport. Request separate quotes for caregivers and long-term care.',
      'Compare especialistas, reabilitação, atendimento domiciliar e transporte. Peça valores separados para acompanhantes e cuidados de longa duração.',
    ],
    [],
  ],
]
export const rentTopics: Topic[] = [
  [
    'buscar',
    ['Dónde buscar y qué preguntar', 'Where to look and what to ask', 'Onde procurar e o que perguntar'],
    [
      'Si todavía estás eligiendo barrio, compará Airbnb, hoteles y colivings por precio total, cancelación, servicios y plazo. Para alquilar a largo plazo, visitá la vivienda y pedí por escrito precio, moneda, reajuste, plazo, gastos comunes, comisión con impuestos y garantías aceptadas antes de señar.',
      'Compare short stays by total price, cancellation terms, utilities and length. For a longer lease, visit the property and request written terms on currency, rent adjustments, term, building charges, commission with taxes and accepted guarantees before paying a reservation fee.',
      'Compare Airbnb, hotéis e colivings pelo preço total, cancelamento, serviços e prazo. Para um aluguel longo, visite o imóvel e peça por escrito preço, moeda, reajuste, prazo, condomínio, comissão com impostos e garantias aceitas antes de pagar um sinal.',
    ],
    [
      ['Airbnb', 'https://www.airbnb.com/'],
      ['Booking.com', 'https://www.booking.com/'],
      ['Colivings', '/llegada#colivings'],
      ['Portales · Listings · Imóveis', '/servicios#vivienda'],
      ['Barrios · Neighborhoods · Bairros', '/guias/barrios-montevideo'],
    ],
  ],
  [
    'garantias',
    [
      'Garantías de alquiler para recién llegados',
      'Rental guarantees for newcomers',
      'Garantias de aluguel para recém-chegados',
    ],
    [
      'Pedí primero la lista de garantías que acepta el propietario. Si aún no tenés recibos locales, preguntá si admiten contrato laboral, extractos bancarios o ingresos del exterior y si exigen traducción. Un depósito en el BHU puede servir si tenés ahorros y el propietario lo acepta. Si preferís conservarlos, consultá una evaluación previa con una aseguradora o ANDA. La aprobación depende de cada entidad.',
      'Ask which guarantees the owner accepts. Without local payslips, check whether employment contracts, bank statements or foreign income are accepted and whether translations are needed. Consider a BHU deposit if you have savings and the owner agrees. To preserve savings, ask an insurer or ANDA for a preliminary assessment. Approval varies.',
      'Pergunte quais garantias o proprietário aceita. Sem contracheques locais, confirme se aceitam contrato de trabalho, extratos ou renda do exterior e se exigem tradução. Considere depósito no BHU se tiver reservas e o proprietário concordar. Para preservar a poupança, solicite análise prévia de uma seguradora ou da ANDA. A aprovação depende da instituição.',
    ],
    [],
  ],
  [
    'seguro',
    ['Seguro de alquiler', 'Rental guarantee insurance', 'Seguro-fiança'],
    [
      'La aseguradora evalúa tus ingresos y la vivienda. Pedí cotización de la prima, forma de pago, renovación y cobertura de alquiler, gastos comunes y daños. La prima es el costo del seguro. Si la compañía paga una deuda tuya al propietario, revisá cómo puede reclamarte el reintegro.',
      'The insurer assesses income and the property. Request the premium, payment schedule, renewal terms and cover for rent, building charges and damage. The premium pays for insurance. Check your repayment obligations if the insurer settles a debt with the landlord.',
      'A seguradora avalia renda e imóvel. Peça valor do prêmio, parcelamento, renovação e cobertura de aluguel, condomínio e danos. O prêmio é o custo do seguro. Confira quando a seguradora poderá cobrar de você valores pagos ao proprietário.',
    ],
    [
      ['BSE', 'https://www.bse.com.uy/portal-comercial/seguros/garantia-de-alquiler/'],
      ['MAPFRE', 'https://www.mapfre.com.uy/garantia-de-alquiler/alquiler-de-vivienda/'],
    ],
  ],
  [
    'deposito',
    ['Depósito en efectivo en el BHU', 'Cash deposit through BHU', 'Depósito em dinheiro no BHU'],
    [
      'Para vivienda, el Banco Hipotecario del Uruguay (BHU) permite depositar hasta cinco meses de alquiler en una cuenta en unidades indexadas (UI). El monto se acuerda con el propietario. El banco publica un arancel del 5 % del depósito. Con un alquiler de $30.000 y tres meses de garantía, inmovilizás $90.000 y el arancel es $4.500. Confirmá quién lo paga y cómo se libera el saldo al finalizar. Evitá entregar efectivo sin formalizar la garantía.',
      'For housing, Banco Hipotecario del Uruguay (BHU) accepts up to five months of rent in an inflation-indexed account (UI). Agree on the amount with the owner. BHU lists a 5% setup fee. At UYU 30,000 rent, three months tie up UYU 90,000 and the fee is UYU 4,500. Confirm who pays it and the release procedure. Avoid informal cash handovers.',
      'Para moradia, o Banco Hipotecario del Uruguay (BHU) aceita até cinco aluguéis em conta em unidades indexadas (UI). Combine o valor com o proprietário. A tarifa publicada é de 5% do depósito. Com aluguel de 30.000 pesos e três meses de garantia, ficam bloqueados 90.000 pesos e a tarifa é de 4.500. Confirme quem paga e como liberar o saldo no fim. Evite entregar dinheiro sem formalizar a garantia.',
    ],
    [
      ['BHU', 'https://www.bhu.com.uy/garantia-de-alquiler'],
      ['BHU · 5 %', 'https://www.bhu.com.uy/node/237'],
      ['IMPO · Art. 38', 'https://www.impo.com.uy/bases/decretos-ley/14219-1974/38'],
    ],
  ],
  [
    'anda',
    ['Garantía de ANDA', 'ANDA guarantee', 'Garantia da ANDA'],
    [
      'ANDA es la Asociación Nacional de Afiliados. Requiere afiliación y evalúa ingresos y antigüedad laboral. Preguntá por cuota social, comisión, posibilidad de sumar ingresos y alternativas con garante o depósito si todavía no reunís los requisitos.',
      'ANDA is a membership association. It checks income and length of employment. Ask about membership, fees, combining incomes and options involving a guarantor or deposit if you do not meet standard requirements.',
      'A ANDA é uma associação. Exige filiação e avalia renda e tempo de trabalho. Consulte mensalidade, comissão, composição de renda e alternativas com fiador ou depósito caso ainda não cumpra os requisitos.',
    ],
    [['ANDA', 'https://anda.com.uy/garantia-de-alquiler/inquilino/preguntas-frecuentes/']],
  ],
  [
    'estado',
    [
      'Garantías estatales · CGN, MVOT y ANV',
      'Government programs · CGN, MVOT and ANV',
      'Garantias públicas · CGN, MVOT e ANV',
    ],
    [
      'La Contaduría General de la Nación (CGN) ofrece garantías para determinados funcionarios, jubilados y empleados de empresas habilitadas. El Fondo de Garantía de Alquiler del Ministerio de Vivienda (MVOT) tiene requisitos de ingresos, continuidad y topes. Revisá con la Agencia Nacional de Vivienda (ANV) dónde iniciar el trámite según tu departamento.',
      'CGN serves eligible public employees, pensioners and staff of participating companies. The housing ministry’s guarantee fund (MVOT) sets income, work history and rent limits. Check with the housing agency (ANV) where to apply in your department.',
      'A CGN atende determinados funcionários, aposentados e empregados de empresas habilitadas. O fundo do Ministério da Habitação (MVOT) define requisitos de renda, continuidade e limites de aluguel. Consulte a Agência Nacional de Habitação (ANV) sobre onde solicitar no seu departamento.',
    ],
    [
      ['CGN', 'https://www.gub.uy/tramites/alquiler-contaduria-general-nacion'],
      [
        'MVOT',
        'https://www.gub.uy/ministerio-vivienda-ordenamiento-territorial/politicas-y-gestion/garantia-alquiler',
      ],
      ['ANV', 'https://anv.gub.uy/fondo-de-garantia-de-alquiler'],
    ],
  ],
  [
    'sin-garantia',
    ['Alquiler sin garantía', 'Renting without a guarantee', 'Aluguel sem garantia'],
    [
      'El régimen del artículo 421 de la Ley 19.889 requiere, entre otras condiciones, vivienda sin garantía de ningún tipo y contrato escrito con plazo, precio y aceptación expresa del régimen. Tiene reglas propias de desalojo. Consultá con un profesional antes de firmar, sobre todo si además te piden un depósito como garantía.',
      'Article 421 of Law 19,889 requires, among other conditions, residential use, no guarantee of any kind and a written agreement stating term, rent and express adoption of this regime. Eviction rules differ. Obtain legal advice before signing, especially if a security deposit is also requested.',
      'O artigo 421 da Lei 19.889 exige, entre outras condições, uso residencial, ausência de qualquer garantia e contrato escrito com prazo, preço e adesão expressa ao regime. Há regras próprias de despejo. Consulte um profissional antes de assinar, especialmente se pedirem caução.',
    ],
    [['IMPO · Art. 421', 'https://www.impo.com.uy/bases/leyes/19889-2020/421']],
  ],
  [
    'contrato',
    [
      'Antes de firmar y al entregar las llaves',
      'Before signing and handing back the keys',
      'Antes de assinar e ao devolver as chaves',
    ],
    [
      'Verificá quién está autorizado a alquilar. Separá primer mes, comisión, mudanza y costo de garantía del saldo recuperable. Revisá luz, agua, internet, humedad, inventario y salida anticipada. Documentá el estado con fotos al entrar y al salir. Pedí recibos, constancia de devolución de llaves y liberación de la garantía.',
      'Verify the landlord’s authority. Separate the first rent payment, agency fee, move and guarantee costs from any recoverable balance. Check utilities, internet, damp, inventory and early termination. Photograph the property at move-in and move-out. Keep receipts and written confirmation of key return and guarantee release.',
      'Verifique a autorização para alugar. Separe primeiro aluguel, comissão, mudança e custos da garantia do saldo recuperável. Confira serviços, internet, umidade, inventário e rescisão. Fotografe o imóvel na entrada e na saída. Guarde recibos, comprovante de entrega das chaves e liberação da garantia.',
    ],
    [],
  ],
]
