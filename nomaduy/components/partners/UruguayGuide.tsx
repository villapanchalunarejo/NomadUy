import type {SiteLanguage} from '@/lib/languages'

type Guide = {
  labels: string[]
  note: string
  items: [string, string][]
}

const guides: Record<SiteLanguage, Guide> = {
  "es": {
    "labels": [
      "¿Por qué Uruguay?",
      "Empresas",
      "Personas",
      "Preguntas frecuentes",
      "Residencia y ciudadanía",
      "Impuestos personales",
      "Abrir una empresa"
    ],
    "note": "Esta guía presenta información general de forma simplificada y no constituye asesoramiento personalizado. Antes de tomar una decisión, te recomendamos verificar con un profesional cómo se aplica a tu caso.",
    "items": [
      [
        "Comercio internacional",
        "En operaciones admitidas con mercadería que no ingresa a Uruguay, la Resolución 51/997 de la DGI fija la base del IRAE en el 3% de la diferencia entre el precio de venta y el de compra."
      ],
      [
        "Zonas francas",
        "Los usuarios autorizados pueden quedar exonerados de tributos nacionales como el IRAE por las actividades aprobadas dentro de la zona."
      ],
      [
        "Desarrollo de software",
        "Las empresas que desarrollan software en Uruguay pueden acceder a una exoneración parcial o total del IRAE según el trabajo local y el tipo de ingreso."
      ],
      [
        "Tax holiday",
        "Ciertas rentas de fuente extranjera pueden quedar exoneradas si se cumplen determinadas condiciones."
      ],
      [
        "Cédula y pasaporte",
        "Con el certificado de Migración podés solicitar la cédula mientras se tramita la residencia definitiva. El pasaporte se solicita por separado tras obtener la ciudadanía."
      ],
      [
        "¿Puedo solicitar directamente la residencia permanente?",
        "Sí, si cumplís los requisitos de la vía que corresponda a tu nacionalidad. Revisá documento vigente, antecedentes penales y vacunas. Según el caso, pueden pedir partida de nacimiento, medios de vida y carné de salud. Verificá apostillas y traducciones antes de viajar."
      ],
      [
        "¿Cuándo puedo pedir la cédula?",
        "Cuando Migración emita el certificado de residencia definitiva en trámite. Para conservar otra residencia, consultá los límites de ausencia de ambos países. Cada país del Mercosur tiene sus propios trámites de residencia."
      ],
      [
        "¿Cuándo puedo solicitar la ciudadanía?",
        "En general, se requieren tres años de residencia habitual con familia constituida en Uruguay o cinco sin ella, buena conducta y una actividad o medios admitidos por ley. El pasaporte se tramita aparte. Uruguay suele permitir conservar la nacionalidad de origen. Revisá la legislación del otro país y los efectos de una naturalización posterior. Para viajes sin visa al espacio Schengen, el límite habitual es de 90 días en cualquier período de 180. Confirmá que el destino acepte tu pasaporte y la exención de visa."
      ],
      [
        "¿Cómo sé si me corresponde el tax holiday?",
        "Un asesor local puede revisar tu residencia fiscal y el origen de tus ingresos para confirmar si cumplís las condiciones."
      ],
      [
        "¿Cómo tributan las rentas locales?",
        "Las rentas de fuente uruguaya se rigen por las normas fiscales locales."
      ],
      [
        "¿Cuánto tributa la empresa?",
        "La tasa general del IRAE es del 25% de la renta neta fiscal, una vez deducidos los gastos admitidos. Un proyecto promovido puede reducir el IRAE según la inversión elegible, las metas y los topes. Para ingresos internacionales, revisá el convenio aplicable y los créditos fiscales disponibles."
      ],
      [
        "¿Qué incentivo se ajusta a mi negocio?",
        "En trading importa el recorrido de los bienes. Si aplica la Resolución 51/997, una compra a 100 y venta a 120 da una base de 0,60 y un IRAE de 0,15. En zonas francas, verificá la autorización y dónde se trabaja. Para software, documentá costos de desarrollo local, contratos y propiedad intelectual."
      ],
      [
        "¿Puedo constituir una empresa desde el exterior?",
        "Los accionistas pueden residir fuera del país. Un escribano puede confirmar qué pasos se hacen por poder y qué documentos requieren apostilla o traducción. Una S.A. necesita domicilio fiscal local, estatuto, aprobaciones, inscripción societaria, altas en DGI y BPS y comunicación de beneficiarios finales al Banco Central cuando corresponda."
      ]
    ]
  },
  "en": {
    "labels": [
      "Why Uruguay?",
      "Business",
      "Individuals",
      "Questions clients ask",
      "Residence and citizenship",
      "Personal taxes",
      "Starting a business"
    ],
    "note": "This guide offers a simplified overview for general information only. It does not constitute personalized advice. Before making a decision, we recommend asking a qualified professional how the information applies to your situation.",
    "items": [
      [
        "International trading",
        "For qualifying trades in goods that never enter Uruguay, DGI Resolution 51/997 sets the corporate income tax (IRAE) base at just 3% of the difference between sale and purchase prices."
      ],
      [
        "Free zones",
        "Authorized free zone users can operate in Uruguay without paying national taxes such as IRAE on approved activities within the zone."
      ],
      [
        "Software development",
        "Companies that develop software in Uruguay can qualify for a partial or full IRAE exemption on software income, depending on the work performed locally and the type of income."
      ],
      [
        "Tax holiday",
        "A tax holiday may apply to certain foreign-source income if the relevant conditions are met."
      ],
      [
        "Uruguayan ID card and passport",
        "With a certificate from the immigration office, applicants can request a local ID card (cédula) while their permanent residence application is pending. A Uruguayan passport requires a separate application after obtaining citizenship."
      ],
      [
        "Can I apply directly?",
        "Eligible applicants can apply without first holding temporary residence. Check the route by nationality before travel. Prepare a valid passport or accepted ID, police certificates and vaccination records. Depending on the case, add a birth certificate, proof of income and a health card. Check apostilles and translations before departure."
      ],
      [
        "When can I get an ID card?",
        "Once immigration issues the certificate for a pending permanent residence application, you can apply for a cédula. To keep residence elsewhere, check both countries’ rules on absences. Other Mercosur countries have their own residence procedures."
      ],
      [
        "When is citizenship possible?",
        "The usual threshold is three years of habitual residence with an established family in Uruguay or five without. Applicants must also show good conduct and a qualifying occupation, assets or other means under the law. A passport is a separate step. Uruguay generally allows applicants to retain their original nationality. Check the other country’s law and the effect of any later naturalization. Uruguayan passport holders can generally visit the Schengen area without a visa. Before travel, confirm passport recognition and visa rules with the destination. The usual visa-free limit for eligible travelers is 90 days in any 180."
      ],
      [
        "How do I check eligibility?",
        "A local adviser can review your tax residence and income sources to confirm whether you qualify."
      ],
      [
        "How is local income treated?",
        "Income from Uruguayan sources follows local tax rules."
      ],
      [
        "How much tax will the business pay?",
        "Standard IRAE is 25% of net taxable income after allowable expenses. An approved investment project may reduce IRAE by a percentage of eligible investment, subject to targets and limits. For cross-border income, check the applicable treaty and how it allocates taxing rights or allows credits."
      ],
      [
        "Which incentive fits my business?",
        "For trading, trace the route of the goods. Under Resolution 51/997, a qualifying purchase at 100 and sale at 120 gives a taxable base of 0.60 and IRAE of 0.15. For free zones, check user authorization and where activities take place. For software, document local development costs, contracts and intellectual property rights."
      ],
      [
        "Can I incorporate from abroad?",
        "Shareholders can live abroad. A local notary can confirm which steps a representative can handle and which documents need an apostille or translation. A corporation (S.A.) needs a local tax address, bylaws, corporate approvals and registration, DGI and BPS enrollment and applicable beneficial ownership reporting to the Central Bank."
      ]
    ]
  },
  "pt": {
    "labels": [
      "Por que o Uruguai?",
      "Empresas",
      "Pessoas físicas",
      "Perguntas dos clientes",
      "Residência e cidadania",
      "Impostos pessoais",
      "Abrir uma empresa"
    ],
    "note": "Este guia apresenta informações gerais de forma simplificada e não constitui orientação individualizada. Antes de tomar uma decisão, recomendamos consultar um profissional para verificar como essas informações se aplicam ao seu caso.",
    "items": [
      [
        "Trading internacional",
        "Nas operações elegíveis com mercadorias que não entram no Uruguai, a Resolução 51/997 da DGI limita a base de cálculo do imposto de renda empresarial (IRAE) a 3% da diferença entre os preços de venda e de compra."
      ],
      [
        "Zonas francas",
        "Empresas autorizadas a operar como usuárias de zonas francas podem obter isenção de tributos nacionais, como o IRAE, sobre as atividades aprovadas e realizadas na zona."
      ],
      [
        "Desenvolvimento de software",
        "Empresas que desenvolvem software no Uruguai podem obter isenção parcial ou total do IRAE sobre a renda de software, conforme o trabalho realizado no país e o tipo de receita."
      ],
      [
        "Tax holiday",
        "Certas rendas de fonte estrangeira podem ter isenção fiscal se os requisitos forem atendidos."
      ],
      [
        "Cédula de identidade e passaporte",
        "Com o certificado emitido pela autoridade migratória, já é possível solicitar a cédula uruguaia enquanto o pedido de residência permanente está em análise. O passaporte uruguaio exige um pedido separado após a obtenção da cidadania."
      ],
      [
        "Posso pedir residência permanente diretamente?",
        "Quem atende aos requisitos pode solicitar a residência permanente sem passar pela temporária. Antes da viagem, confirme a modalidade conforme a nacionalidade. Separe passaporte ou identidade aceita, antecedentes criminais e comprovante de vacinação. Conforme o caso, inclua certidão de nascimento, comprovante de renda e carteira de saúde. Verifique apostilas e traduções."
      ],
      [
        "Quando posso pedir a cédula?",
        "Com o certificado da autoridade migratória que comprova o pedido de residência permanente em andamento, já é possível solicitar a cédula. Para manter outra residência, confira as regras de ausência dos dois países. Cada país do Mercosul tem seu próprio processo de residência."
      ],
      [
        "Quando posso solicitar a cidadania?",
        "Em geral, são três anos de residência habitual com família constituída no Uruguai ou cinco sem ela. É preciso comprovar boa conduta e atividade profissional, patrimônio ou outro meio previsto em lei. O passaporte exige um pedido separado. Em geral, o Uruguai permite manter a nacionalidade de origem. Confira a lei do outro país e os efeitos de uma naturalização posterior. O passaporte uruguaio costuma permitir visitas curtas sem visto ao espaço Schengen. Confirme a aceitação do documento no destino. Para viajantes dispensados de visto no espaço Schengen, o limite usual é de 90 dias a cada período de 180."
      ],
      [
        "Como saber se tenho direito ao benefício?",
        "Um especialista local pode avaliar sua residência fiscal e a origem dos seus rendimentos para confirmar se você atende aos requisitos."
      ],
      [
        "Como são tributadas as rendas locais?",
        "As rendas de fonte uruguaia seguem as regras tributárias locais."
      ],
      [
        "Quanto a empresa vai pagar de imposto?",
        "A alíquota geral do IRAE é de 25% sobre o lucro fiscal após despesas dedutíveis. Projetos de investimento aprovados podem reduzir o IRAE em um percentual do investimento elegível, com metas e limites. Para rendas internacionais, confira o tratado aplicável e as regras de tributação e crédito."
      ],
      [
        "Qual incentivo se aplica à minha empresa?",
        "No trading, confirme o trajeto da mercadoria. Pela Resolução 51/997, em uma operação elegível de compra por 100 e venda por 120, a base é 0,60 e o IRAE é 0,15. Em zonas francas, confira a autorização do usuário e o local das atividades. Para software, documente os custos de desenvolvimento local, contratos e direitos de propriedade intelectual."
      ],
      [
        "Posso abrir uma empresa do exterior?",
        "Os acionistas podem morar no exterior. Um tabelião uruguaio pode orientar sobre procurações, apostilas e traduções. Uma S.A. exige domicílio fiscal local, estatuto, aprovações e registros societários, inscrição na DGI e no BPS e comunicação dos beneficiários finais ao Banco Central quando aplicável."
      ]
    ]
  },
  "de": {
    "labels": [
      "Warum Uruguay?",
      "Unternehmen",
      "Privatpersonen",
      "Häufige Fragen",
      "Aufenthalt und Staatsbürgerschaft",
      "Persönliche Steuern",
      "Unternehmensgründung"
    ],
    "note": "Dieser Leitfaden bietet allgemeine Informationen in vereinfachter Form und ersetzt keine individuelle Beratung. Lassen Sie vor einer Entscheidung fachlich prüfen, was für Ihren konkreten Fall gilt.",
    "items": [
      [
        "Internationaler Handel",
        "Bei bestimmten Geschäften mit Waren, die nicht nach Uruguay gelangen, beträgt die Bemessungsgrundlage der Unternehmenssteuer IRAE laut DGI-Beschluss 51/997 nur 3 % der Differenz zwischen Verkaufs- und Einkaufspreis."
      ],
      [
        "Freizonen",
        "Zugelassene Nutzer können für genehmigte Tätigkeiten innerhalb der Freizone von nationalen Steuern wie der IRAE befreit sein."
      ],
      [
        "Softwareentwicklung",
        "Für in Uruguay entwickelte Software kommt je nach Tätigkeit vor Ort und Art der Einkünfte eine teilweise oder vollständige IRAE-Befreiung infrage."
      ],
      [
        "Tax Holiday",
        "Bestimmte Einkünfte aus ausländischen Quellen können unter gewissen Voraussetzungen steuerfrei sein."
      ],
      [
        "Personalausweis und Reisepass",
        "Mit der Bescheinigung der Einwanderungsbehörde können Sie die Cédula schon während des Verfahrens für einen Daueraufenthalt beantragen. Den Reisepass beantragen Sie nach Erwerb der Staatsbürgerschaft separat."
      ],
      [
        "Kann ich direkt einen Daueraufenthalt beantragen?",
        "Je nach Staatsangehörigkeit und Voraussetzungen ist dies ohne vorherigen befristeten Aufenthalt möglich. Prüfen Sie vor der Reise Ausweis, Führungszeugnisse und Impfnachweise sowie gegebenenfalls Geburtsurkunde, Einkommensnachweis, Gesundheitskarte, Apostillen und Übersetzungen."
      ],
      [
        "Wann kann ich die Cédula beantragen?",
        "Sobald die Behörde das laufende Verfahren für den Daueraufenthalt bescheinigt. Prüfen Sie bei einem weiteren Wohnsitz die Abwesenheitsregeln beider Länder. Jeder Mercosur-Staat hat eigene Aufenthaltsverfahren."
      ],
      [
        "Wann kann ich die Staatsbürgerschaft beantragen?",
        "In der Regel nach drei Jahren gewöhnlichen Aufenthalts mit Familie in Uruguay oder fünf Jahren ohne Familie. Auch ein guter Leumund und eine anerkannte Tätigkeit oder entsprechende Mittel sind nachzuweisen. Der Pass ist separat zu beantragen. Uruguay erlaubt meist die Beibehaltung der bisherigen Staatsangehörigkeit. Prüfen Sie das Recht des anderen Landes und die Folgen späterer Einbürgerungen. Für visumfreie Schengen-Reisen gelten meist 90 Tage je 180 Tage. Klären Sie vorab Passanerkennung und Visumpflicht."
      ],
      [
        "Wie prüfe ich meinen Anspruch auf das Tax Holiday?",
        "Eine Fachperson vor Ort kann Ihre steuerliche Ansässigkeit und Ihre Einkommensquellen prüfen."
      ],
      [
        "Wie werden lokale Einkünfte besteuert?",
        "Für Einkünfte aus Uruguay gelten die örtlichen Steuervorschriften."
      ],
      [
        "Wie hoch ist die Unternehmenssteuer?",
        "Die IRAE beträgt regulär 25 % des steuerpflichtigen Gewinns nach zulässigen Abzügen. Geförderte Investitionen können die Steuer je nach Investitionshöhe, Zielen und Obergrenzen senken. Prüfen Sie bei Auslandseinkünften das einschlägige Doppelbesteuerungsabkommen und die Steueranrechnung."
      ],
      [
        "Welche Förderung passt zu meinem Unternehmen?",
        "Im Handel zählt der Warenweg. Bei Anwendung des Beschlusses 51/997 ergeben ein Einkauf zu 100 und Verkauf zu 120 eine Steuerbasis von 0,60 und eine IRAE von 0,15. Prüfen Sie in Freizonen Zulassung und Tätigkeitsort. Dokumentieren Sie bei Software lokale Entwicklungskosten, Verträge und Schutzrechte."
      ],
      [
        "Kann ich aus dem Ausland gründen?",
        "Aktionäre können im Ausland wohnen. Ein Notar vor Ort klärt Vollmachten, Apostillen und Übersetzungen. Eine S.A. benötigt eine lokale Steueranschrift, Satzung, Genehmigungen, Registereintrag, Anmeldungen bei DGI und BPS sowie gegebenenfalls die Meldung der wirtschaftlich Berechtigten an die Zentralbank."
      ]
    ]
  },
  "zh": {
    "labels": [
      "为什么选择乌拉圭？",
      "企业",
      "个人",
      "常见问题",
      "居留与公民身份",
      "个人税务",
      "创办企业"
    ],
    "note": "本指南以简明方式提供一般信息，不构成针对个人情况的专业建议。做决定前，建议咨询专业人士，确认相关规定如何适用于您的具体情况。",
    "items": [
      [
        "国际贸易",
        "对于货物不进入乌拉圭且符合条件的交易，根据税务总局第 51/997 号决议，企业所得税（IRAE）的计税基础为购销差价的 3%。"
      ],
      [
        "自由区",
        "获准在自由区经营的企业，其在区内开展的获批业务可免缴企业所得税等国家税。"
      ],
      [
        "软件开发",
        "在乌拉圭开发软件的企业，可根据本地开发活动及收入类型，享受软件收入部分或全部免征企业所得税的优惠。"
      ],
      [
        "税收优惠期（Tax holiday）",
        "满足相关条件时，某些境外来源的收入可享受免税优惠。"
      ],
      [
        "身份证与护照",
        "凭移民局出具的证明，可在永久居留申请审批期间申领当地身份证（cédula）。取得公民身份后，需另行申请乌拉圭护照。"
      ],
      [
        "可以直接申请永久居留吗？",
        "符合条件者无需先取得临时居留。出发前请根据国籍确认申请途径，准备有效护照或认可的身份证件、无犯罪记录证明和疫苗接种记录。视情况还需出生证明、收入证明及健康卡。请提前核实附加证明书和翻译要求。"
      ],
      [
        "何时可以申请身份证？",
        "移民局出具永久居留申请受理证明后即可申请。如需保留其他国家的居留资格，请核查两国对离境时间的限制。南方共同市场各国有各自的居留手续。"
      ],
      [
        "何时可以申请公民身份？",
        "通常，在乌拉圭已组建家庭者需在当地惯常居住三年，其他人需五年。申请人还须证明品行良好，并符合职业或经济条件。护照需另行申请。乌拉圭通常允许保留原国籍，但应核实原籍国法律和日后加入其他国籍的影响。前往申根区前请确认目的地是否认可护照及准予免签。符合免签条件者通常在任意 180 天内最多停留 90 天。"
      ],
      [
        "如何确认能否享受税收优惠期？",
        "可请当地专业顾问根据您的税务居民身份和收入来源核实资格。"
      ],
      [
        "本地收入如何纳税？",
        "来源于乌拉圭的收入适用当地税法。"
      ],
      [
        "企业需缴多少税？",
        "扣除允许列支的费用后，企业所得税一般为应税净利润的 25%。获批项目可按合资格投资额的一定比例减免税款，具体取决于项目目标和限额。跨境收入应核实适用的税收协定、征税权分配和抵免规则。"
      ],
      [
        "哪种优惠适合我的企业？",
        "贸易业务要核实货物流向。若适用第 51/997 号决议，买价 100、卖价 120 时，计税基础为 0.60，企业所得税为 0.15。自由区企业应核查经营许可和业务地点。软件企业应保留本地开发成本、合同及知识产权资料。"
      ],
      [
        "能从国外设立公司吗？",
        "股东可居住在境外。当地公证人可以确认哪些手续能委托办理、哪些文件需附加证明书或翻译。股份公司（S.A.）需有本地税务地址和章程，完成审批、公司登记及税务总局（DGI）与社会保障机构（BPS）登记，并按规定向中央银行申报最终受益人。"
      ]
    ]
  },
  "ru": {
    "labels": [
      "Почему Уругвай?",
      "Для бизнеса",
      "Для частных лиц",
      "Частые вопросы",
      "Проживание и гражданство",
      "Личные налоги",
      "Открытие компании"
    ],
    "note": "Здесь в упрощённой форме изложена общая информация. Она не заменяет индивидуальную консультацию. Прежде чем принять решение, рекомендуем уточнить у специалиста, как эти правила применяются в вашем случае.",
    "items": [
      [
        "Международная торговля",
        "Для некоторых сделок с товарами, которые не ввозят в Уругвай, решение DGI № 51/997 устанавливает базу налога на прибыль (IRAE) в размере 3% разницы между ценой продажи и закупки."
      ],
      [
        "Свободные зоны",
        "Участники свободной зоны могут получить освобождение от государственных налогов, включая IRAE, по разрешённым видам деятельности на территории зоны."
      ],
      [
        "Разработка ПО",
        "Доход от разработки ПО в Уругвае может полностью или частично освобождаться от IRAE в зависимости от работ в стране и вида дохода."
      ],
      [
        "Налоговые каникулы",
        "При соблюдении ряда условий некоторые доходы из иностранных источников могут освобождаться от налога."
      ],
      [
        "Удостоверение личности и паспорт",
        "Со справкой миграционной службы можно подать заявление на удостоверение личности (cédula), пока рассматривается заявление на ПМЖ. Паспорт оформляют отдельно после получения гражданства."
      ],
      [
        "Можно ли сразу подать на ПМЖ?",
        "Если вы соответствуете требованиям, предварительный временный статус не нужен. Уточните порядок для вашего гражданства. Подготовьте паспорт или другой признанный документ, справки о несудимости и прививках. Могут потребоваться свидетельство о рождении, подтверждение дохода и медицинская карта. Заранее проверьте требования к апостилю и переводам."
      ],
      [
        "Когда можно оформить cédula?",
        "Когда миграционная служба выдаст справку о рассмотрении заявления на ПМЖ. Для сохранения другого вида на жительство проверьте ограничения на отсутствие в обеих странах. В каждой стране Меркосур свой порядок оформления проживания."
      ],
      [
        "Когда можно подать на гражданство?",
        "Обычно нужно прожить в стране три года при наличии семьи в Уругвае или пять лет без неё, подтвердить благонадёжность и предусмотренные законом занятие или средства. Паспорт оформляют отдельно. Уругвай обычно разрешает сохранить исходное гражданство. Проверьте законы другой страны и последствия дальнейшей натурализации. Для безвизовых поездок в Шенгенскую зону обычно действует лимит 90 дней за любые 180 дней. Уточните признание паспорта и визовые правила страны назначения."
      ],
      [
        "Как проверить право на налоговые каникулы?",
        "Местный консультант проверит ваше налоговое резидентство и источники доходов."
      ],
      [
        "Как облагаются местные доходы?",
        "К доходам из источников в Уругвае применяются местные налоговые правила."
      ],
      [
        "Сколько налогов платит компания?",
        "Обычная ставка IRAE составляет 25% налогооблагаемой прибыли после допустимых вычетов. Одобренный инвестиционный проект может снизить налог с учётом объёма инвестиций, целей и лимитов. Для международных доходов проверьте применимое налоговое соглашение и правила зачёта налогов."
      ],
      [
        "Какая льгота подходит моему бизнесу?",
        "В торговле важен маршрут товара. Если применимо решение № 51/997, при покупке за 100 и продаже за 120 база равна 0,60, а IRAE — 0,15. Для свободной зоны проверьте разрешение и место работы. Для ПО документируйте местные затраты на разработку, договоры и интеллектуальные права."
      ],
      [
        "Можно ли открыть компанию из-за границы?",
        "Акционеры могут жить за рубежом. Местный нотариус уточнит, какие действия доступны по доверенности и где нужны апостиль или перевод. Для S.A. нужны местный налоговый адрес, устав, согласования, регистрация компании и постановка на учёт в DGI и BPS. В предусмотренных случаях в Центробанк сообщают сведения о конечных бенефициарах."
      ]
    ]
  },
  "uk": {
    "labels": [
      "Чому Уругвай?",
      "Для бізнесу",
      "Для фізичних осіб",
      "Поширені запитання",
      "Проживання та громадянство",
      "Особисті податки",
      "Відкриття компанії"
    ],
    "note": "Цей посібник містить загальну інформацію у спрощеній формі й не замінює індивідуальної консультації. Перш ніж ухвалювати рішення, радимо уточнити у фахівця, як ці правила застосовуються саме у вашій ситуації.",
    "items": [
      [
        "Міжнародна торгівля",
        "Для окремих операцій із товарами, які не ввозять до Уругваю, рішення DGI № 51/997 встановлює базу податку на прибуток (IRAE) у розмірі 3% різниці між ціною продажу й закупівлі."
      ],
      [
        "Вільні зони",
        "Уповноважені користувачі вільних зон можуть отримати звільнення від державних податків, зокрема IRAE, на дозволену діяльність у межах зони."
      ],
      [
        "Розробка програмного забезпечення",
        "Дохід від розробки програм в Уругваї може повністю або частково звільнятися від IRAE залежно від місцевих робіт і виду доходу."
      ],
      [
        "Податкові канікули",
        "За певних умов окремі доходи з іноземних джерел можуть звільнятися від оподаткування."
      ],
      [
        "Посвідчення особи й паспорт",
        "З довідкою міграційної служби можна подати заяву на посвідчення особи (cédula), поки триває розгляд заяви на постійне проживання. Паспорт оформлюють окремо після набуття громадянства."
      ],
      [
        "Чи можна одразу подати заяву на постійне проживання?",
        "Якщо ви відповідаєте вимогам, попередній тимчасовий статус не потрібен. Уточніть процедуру для вашого громадянства. Підготуйте паспорт чи інший визнаний документ, довідки про несудимість і щеплення. Можуть знадобитися свідоцтво про народження, підтвердження доходу й медична картка. Перевірте вимоги до апостиля та перекладів до поїздки."
      ],
      [
        "Коли можна оформити cédula?",
        "Після видачі довідки про розгляд заяви на постійне проживання. Щоб зберегти право проживання в іншій країні, перевірте допустимі строки відсутності в обох країнах. Кожна країна Меркосур має власну процедуру."
      ],
      [
        "Коли можна подати заяву на громадянство?",
        "Зазвичай потрібно прожити в країні три роки за наявності сім’ї в Уругваї або п’ять без неї, підтвердити добру поведінку та передбачені законом діяльність чи засоби для існування. Паспорт оформлюють окремо. Уругвай зазвичай дозволяє зберегти попереднє громадянство. Перевірте закони іншої країни й наслідки подальшої натуралізації. Для безвізових поїздок до Шенгенської зони зазвичай діє обмеження 90 днів протягом будь-яких 180 днів. Перевірте визнання паспорта та візові вимоги країни призначення."
      ],
      [
        "Як перевірити право на податкові канікули?",
        "Місцевий консультант може перевірити ваше податкове резидентство та джерела доходів."
      ],
      [
        "Як оподатковують місцеві доходи?",
        "До доходів із джерел в Уругваї застосовують місцеві податкові правила."
      ],
      [
        "Скільки сплачує компанія?",
        "Стандартна ставка IRAE становить 25% оподатковуваного прибутку після дозволених відрахувань. Схвалений проєкт може зменшити податок залежно від обсягу інвестицій, цілей і лімітів. Для міжнародних доходів перевірте відповідну угоду та правила зарахування податків."
      ],
      [
        "Яка пільга підходить моєму бізнесу?",
        "У торгівлі важливий маршрут товару. Якщо діє рішення № 51/997, за закупівлі за 100 і продажу за 120 база дорівнює 0,60, а IRAE — 0,15. Для вільних зон перевірте дозвіл і місце діяльності. Для програм документуйте місцеві витрати на розробку, договори та права інтелектуальної власності."
      ],
      [
        "Чи можна заснувати компанію з-за кордону?",
        "Акціонери можуть жити за кордоном. Нотаріус уточнить, які дії можливі за довіреністю та де потрібні апостиль чи переклад. Для S.A. потрібні місцева податкова адреса, статут, погодження, реєстрація компанії та облік у DGI і BPS. У передбачених випадках Центральному банку повідомляють про кінцевих бенефіціарів."
      ]
    ]
  },
  "sr": {
    "labels": [
      "Зашто Уругвај?",
      "За предузећа",
      "За физичка лица",
      "Честа питања",
      "Боравак и држављанство",
      "Порези за физичка лица",
      "Оснивање предузећа"
    ],
    "note": "Овај водич даје опште информације у поједностављеном облику и не замењује индивидуални савет. Пре него што донесете одлуку, препоручујемо да са стручњаком проверите како се правила примењују у вашем случају.",
    "items": [
      [
        "Међународна трговина",
        "За одређене послове са робом која не улази у Уругвај, одлука DGI 51/997 утврђује основицу пореза на добит (IRAE) у висини од 3% разлике између продајне и набавне цене."
      ],
      [
        "Слободне зоне",
        "Овлашћени корисници могу бити ослобођени државних пореза, укључујући IRAE, за одобрене делатности унутар зоне."
      ],
      [
        "Развој софтвера",
        "Приход од софтвера развијеног у Уругвају може бити делимично или потпуно ослобођен пореза IRAE, у зависности од локалног рада и врсте прихода."
      ],
      [
        "Пореске олакшице",
        "Одређени приходи из иностранства могу бити ослобођени пореза ако су испуњени одговарајући услови."
      ],
      [
        "Лична карта и пасош",
        "Уз потврду миграционе службе можете затражити личну карту (cédula) док се обрађује захтев за стални боравак. Пасош се тражи посебно након стицања држављанства."
      ],
      [
        "Могу ли одмах да затражим стални боравак?",
        "Ако испуњавате услове, претходни привремени боравак није неопходан. Проверите поступак за своје држављанство. Припремите важећи пасош или признату исправу, уверења о неосуђиваности и потврде о вакцинацији. Могу бити потребни извод из матичне књиге рођених, доказ о приходима и здравствена карта. Проверите услове за апостил и преводе пре пута."
      ],
      [
        "Када могу да затражим личну карту?",
        "Када миграциона служба потврди да је захтев за стални боравак у поступку. За задржавање боравка у другој земљи проверите правила о одсуству у обе државе. Свака земља Меркосура има свој поступак."
      ],
      [
        "Када могу да затражим држављанство?",
        "Обично су потребне три године редовног боравка са породицом у Уругвају или пет година без ње. Потребни су и докази о добром владању и законом признатој делатности или средствима. Пасош се тражи посебно. Уругвај обично дозвољава задржавање првобитног држављанства. Проверите прописе друге државе и последице касније натурализације. За безвизни боравак у Шенгену обично важи ограничење од 90 дана у било којих 180 дана. Проверите признавање пасоша и визна правила одредишта."
      ],
      [
        "Како да проверим право на олакшицу?",
        "Локални саветник може проверити вашу пореску резидентност и изворе прихода."
      ],
      [
        "Како се опорезују локални приходи?",
        "На приходе из извора у Уругвају примењују се локални порески прописи."
      ],
      [
        "Колики порез плаћа предузеће?",
        "Редовна стопа IRAE износи 25% опорезиве добити након признатих расхода. Одобрени пројекти могу смањити порез зависно од прихватљивог улагања, циљева и лимита. За међународне приходе проверите одговарајући споразум и пореске кредите."
      ],
      [
        "Који подстицај одговара мом пословању?",
        "У трговини проверите путању робе. Ако важи одлука 51/997, за набавку по 100 и продају по 120 основица је 0,60, а IRAE износи 0,15. У слободним зонама проверите одобрење и место рада. За софтвер документујте локалне трошкове развоја, уговоре и права интелектуалне својине."
      ],
      [
        "Могу ли да оснујем предузеће из иностранства?",
        "Акционари могу живети у иностранству. Локални јавни бележник може потврдити шта се обавља преко пуномоћника и када су потребни апостил или превод. За S.A. су потребни локална пореска адреса, статут, одобрења, регистрација, пријава код DGI и BPS и, када је прописано, пријава стварних власника Централној банци."
      ]
    ]
  }
,fr:{"labels":["Pourquoi l’Uruguay ?","Affaires","Particuliers","Questions posées par les clients","Résidence et citoyenneté","Impôts personnels","Démarrer une entreprise"],"note":"Ce guide offre un aperçu simplifié pour des informations générales uniquement. Il ne constitue pas un conseil personnalisé. Avant de prendre une décision, nous vous recommandons de demander à un professionnel qualifié comment les informations s'appliquent à votre situation.","items":[["Commerce international","Pour les échanges de biens éligibles qui n'entrent jamais en Uruguay, la résolution DGI 51/997 fixe l'assiette de l'impôt sur les sociétés (IRAE) à seulement 3 % de la différence entre les prix de vente et d'achat."],["Zones franches","Les utilisateurs autorisés de la zone franche peuvent opérer en Uruguay sans payer de taxes nationales telles que IRAE sur les activités approuvées au sein de la zone."],["Développement de logiciels","Les entreprises qui développent des logiciels en Uruguay peuvent bénéficier d'une exonération partielle ou totale de IRAE sur les revenus logiciels, en fonction du travail effectué localement et du type de revenus."],["Exonération fiscale temporaire","Un tax holiday peut s’appliquer à certains revenus de source étrangère si les conditions pertinentes sont remplies."],["Carte d'identité et passeport uruguayens","Munis d'une attestation du bureau de l'immigration, les demandeurs peuvent demander une carte d'identité locale (cédula) pendant que leur demande de résidence permanente est en attente. Un passeport uruguayen nécessite une demande distincte après l'obtention de la citoyenneté."],["Puis-je postuler directement ?","Les candidats éligibles peuvent postuler sans détenir au préalable une résidence temporaire. Vérifiez l'itinéraire par nationalité avant de voyager. Préparez un passeport valide ou une pièce d’identité acceptée, des certificats de police et un carnet de vaccination. Selon les cas, ajoutez un acte de naissance, un justificatif de revenus et une carte santé. Vérifiez les apostilles et les traductions avant le départ."],["Quand puis-je obtenir une carte d'identité ?","Une fois que l'immigration a délivré le certificat pour une demande de résidence permanente en attente, vous pouvez demander une cédula. Pour conserver votre résidence ailleurs, vérifiez les règles d’absence des deux pays. Les autres pays Mercosur ont leurs propres procédures de résidence."],["Quand la citoyenneté est-elle possible ?","Le seuil habituel est de trois ans de résidence habituelle avec une famille établie en Uruguay ou de cinq ans sans. Les candidats doivent également faire preuve d'une bonne conduite et d'une profession, d'actifs ou d'autres moyens admissibles en vertu de la loi. Un passeport est une étape distincte. L'Uruguay permet généralement aux candidats de conserver leur nationalité d'origine. Vérifiez la loi de l’autre pays et les effets de toute naturalisation ultérieure. Les titulaires d'un passeport uruguayen peuvent généralement visiter la zone Schengen sans visa. Avant le voyage, confirmez la reconnaissance du passeport et les règles de visa avec la destination. La limite habituelle sans visa pour les voyageurs éligibles est de 90 jours sur 180."],["Comment puis-je vérifier l'éligibilité ?","Un conseiller local peut examiner votre résidence fiscale et vos sources de revenus pour confirmer si vous êtes admissible."],["Comment sont traités les revenus locaux ?","Les revenus de sources uruguayennes suivent les règles fiscales locales."],["Quel montant d’impôt l’entreprise va-t-elle payer ?","La norme IRAE correspond à 25 % du revenu net imposable après dépenses admissibles. Un projet d'investissement approuvé peut réduire le IRAE d'un pourcentage de l'investissement éligible, sous réserve d'objectifs et de limites. Pour les revenus transfrontaliers, vérifiez la convention applicable et la manière dont elle attribue les droits d'imposition ou autorise les crédits."],["Quelle incitation convient à mon entreprise ?","Pour le commerce, tracez l’itinéraire des marchandises. En vertu de la résolution 51/997, un achat éligible à 100 et une vente à 120 donnent une base imposable de 0,60 et IRAE de 0,15. Pour les zones franches, vérifiez l’autorisation des utilisateurs et le lieu où se déroulent les activités. Pour les logiciels, documentez les coûts de développement local, les contrats et les droits de propriété intellectuelle."],["Puis-je constituer une société depuis l’étranger ?","Les actionnaires peuvent résider à l'étranger. Un notaire local peut confirmer quelles démarches un représentant peut gérer et quels documents nécessitent une apostille ou une traduction. Une société (S.A.) a besoin d'une adresse fiscale locale, de statuts, d'approbations et d'enregistrement d'entreprise, d'une inscription DGI et BPS et d'une déclaration de propriété effective applicable à la Banque centrale."]]}}

const sources: [string, string][][] = [
  [
    [
      "https://www.gub.uy/tramites/residencia-legal-permanente",
      "Migración"
    ],
    [
      "https://www.gub.uy/ministerio-interior/comunicacion/publicaciones/preguntas-frecuentes-sobre-residencia-uruguaya/preguntas-frecuentes-9",
      "Migración · ID"
    ]
  ],
  [
    [
      "https://www.gub.uy/ministerio-interior/comunicacion/publicaciones/preguntas-frecuentes-sobre-residencia-uruguaya/preguntas-frecuentes-9",
      "Migración · ID"
    ]
  ],
  [
    [
      "https://www.gub.uy/tramites/carta-ciudadania-ciudadania-legal-uruguaya",
      "Corte Electoral"
    ],
    [
      "https://www.impo.com.uy/bases/constitucion/1967-1967/81",
      "Art. 81"
    ],
    [
      "https://www.gub.uy/tramites/solicitud-pasaporte-primera-vez-ciudadanos-legales",
      "Pasaporte"
    ],
    [
      "https://www.eeas.europa.eu/uruguay/viajar-y-estudiar_es?s=194",
      "UE"
    ]
  ],
  [
    [
      "https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/regimen-impatriados-residencia-fiscal-partir-del-01012026-opcion-irnr-10",
      "DGI · Tax holiday"
    ]
  ],
  [
    [
      "https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/regimen-impatriados-residencia-fiscal-partir-del-01012026-opcion-irnr-10",
      "DGI · Tax holiday"
    ],
    [
      "https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/irpf-rendimientos-capital-mobiliario",
      "DGI · IRPF"
    ]
  ],
  [
    [
      "https://www.uruguayxxi.gub.uy/es/quiero-invertir/guias-inversor/sistema-tributario/",
      "Uruguay XXI"
    ],
    [
      "https://www.gub.uy/presidencia/comunicacion/noticias/gobierno-aplicara-cambios-regimen-promocion-inversiones-desde-febrero",
      "COMAP"
    ],
    [
      "https://www.gub.uy/ministerio-economia-finanzas/acuerdos-materia-tributaria",
      "MEF"
    ]
  ],
  [
    [
      "https://www.uruguayxxi.gub.uy/uploads/informacion/de3580eb20b548a9c0b62b7cee29754b15ea5dd1.pdf#page=23",
      "Uruguay XXI"
    ],
    [
      "https://www.gub.uy/ministerio-economia-finanzas/politicas-y-gestion/beneficios-tributarios-para-zonas-francas",
      "MEF"
    ],
    [
      "https://invertir.montevideo.gub.uy/sites/default/files/2022-07/Inversiones_doc_TIC.pdf#page=3",
      "Montevideo"
    ]
  ],
  [
    [
      "https://www.uruguayxxi.gub.uy/es/quiero-invertir/faq/",
      "Uruguay XXI"
    ],
    [
      "https://www.bps.gub.uy/11344/inscribir-sociedad-anonima.html",
      "BPS"
    ]
  ]
]

export default function UruguayGuide({locale}: {locale: string}) {
  const language = Object.prototype.hasOwnProperty.call(guides, locale) ? locale as SiteLanguage : 'en'
  const {labels, note, items} = guides[language]
  const [title, business, people, questions, residence, taxes, companies] = labels
  const groups = [
    {heading: business, entries: items.slice(0, 3)},
    {heading: people, entries: items.slice(3, 5)}
  ]
  const topics = [
    {heading: residence, first: 5, end: 8},
    {heading: taxes, first: 8, end: 10},
    {heading: companies, first: 10, end: 13}
  ]
  return (
    <section id="benefits" lang={language === 'zh' ? 'zh-Hans' : language} aria-labelledby="benefits-title">
      <h2 id="benefits-title">{title}</h2>
      <p className="partners-note" style={{maxWidth:'none',fontSize:'0.95rem'}}>{note}</p>
      <div className="partners-grid">
        {groups.map(({heading, entries}) => (
          <article key={heading}>
            <h3>{heading}</h3>
            {entries.map(([label, text]) => (
              <p key={label}><strong>{label}</strong><br/>{text}</p>
            ))}
          </article>
        ))}
      </div>
      <h3 style={{marginTop:32}}>{questions}</h3>
      {topics.map(({heading, first, end}) => (
        <details key={heading} style={{borderTop:'1px solid var(--ink-30)'}}>
          <summary style={{cursor:'pointer',fontWeight:600,padding:'16px 0'}}>{heading}</summary>
          {items.slice(first, end).map(([question, answer], index) => (
            <div key={question}>
              <h4 style={{marginBottom:6}}>{question}</h4>
              <p>{answer}<br/>
                <small>
                  {sources[first + index - 5].map(([url, name], i) => (
                    <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noopener noreferrer">{name}</a></span>
                  ))}
                </small>
              </p>
            </div>
          ))}
        </details>
      ))}
    </section>
  )
}
