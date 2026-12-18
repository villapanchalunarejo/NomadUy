export type Flavor = {
  slug: string
  title: string[]
  summary: string[]
  sections: { id: string; heading: string[]; body: string[][]; links: string[][] }[]
}
export const flavorLabels = ['Sabores de Uruguay', 'Flavors of Uruguay', 'Sabores do Uruguai']
export const flavorPath = (slug: string) => '/guias/' + slug
export const flavors: Flavor[] = [
  {
    slug: 'hugo-soca',
    title: ['Hugo Soca: Uruguay en la cocina', 'Hugo Soca: Uruguay through its food', 'Hugo Soca: o Uruguai na cozinha'],
    summary: ['Cocina casera, productos locales e historias del campo: conocé Uruguay a través de Hugo Soca.', 'Home cooking, local ingredients and rural stories: discover Uruguay through Hugo Soca.', 'Comida caseira, ingredientes locais e histórias do campo: conheça o Uruguai com Hugo Soca.'],
    sections: [
      {
        id: 'cocina-con-identidad',
        heading: ['Un referente para conocer nuestros sabores', 'A guide to Uruguay’s home cooking', 'Uma referência para conhecer nossos sabores'],
        body: [[
          'El chef y comunicador uruguayo Hugo Soca pone en valor la cocina de casa y sus raíces rurales. En su sitio comparte recetas, libros y novedades para acercarte a los sabores del país. Su contenido está principalmente en español.',
          'Uruguayan chef and presenter Hugo Soca celebrates home cooking and his rural roots. His website brings together recipes, books and news to introduce you to the country’s flavours. Most of his content is in Spanish.',
          'O chef e comunicador uruguaio Hugo Soca valoriza a comida caseira e suas raízes rurais. Seu site reúne receitas, livros e novidades para conhecer os sabores do país. O conteúdo é principalmente em espanhol.',
        ]],
        links: [['Hugo Soca', 'https://www.hugosoca.com/'], ['Hugo Soca · Recetas', 'https://www.hugosoca.com/novedades'], ['Gastronomía uruguaya', '/guias/gastronomia-uruguaya']],
      },
      {
        id: 'tierra-al-plato',
        heading: ['De la Tierra al Plato', 'De la Tierra al Plato', 'De la Tierra al Plato'],
        body: [[
          'En su programa De la Tierra al Plato recorre Uruguay y da lugar a las personas que producen nuestros alimentos. Una referencia para conocer el vínculo entre el campo, los ingredientes y la mesa.',
          'His programme De la Tierra al Plato explores Uruguay and the people who produce its food. It offers a way to understand the connection between the countryside, ingredients and the table.',
          'No programa De la Tierra al Plato, ele percorre o Uruguai e apresenta quem produz nossos alimentos. Uma forma de conhecer a ligação entre o campo, os ingredientes e a mesa.',
        ]],
        links: [['Hugo Soca · TV', 'https://www.hugosoca.com/tv-medios']],
      },
      {
        id: 'hugo-resto',
        heading: ['Probar su cocina en Montevideo', 'Try his food in Montevideo', 'Provar sua cozinha em Montevidéu'],
        body: [[
          'hugo resto & café está en Héctor Miranda 2432, Punta Carretas, Montevideo. Consultá su carta y las reservas en el sitio oficial antes de ir.',
          'hugo resto & café is at Héctor Miranda 2432, Punta Carretas, Montevideo. Check its menu and booking details on the official website before visiting.',
          'O hugo resto & café fica na Héctor Miranda 2432, Punta Carretas, Montevidéu. Consulte o cardápio e as reservas no site oficial antes de ir.',
        ]],
        links: [['hugo resto & café', 'https://www.hugosoca.com/restaurante-punta-carretas']],
      },
    ],
  },
  {
    slug: 'gastronomia-uruguaya',
    title: [
      'Gastronomía uruguaya y recetas de campo',
      'Uruguayan food and country recipes',
      'Gastronomia uruguaia e receitas do campo',
    ],
    sections: [
      {
        id: 'mesa',
        heading: [
          'Qué pedir en un bar o una panadería',
          'What to order at a bar or bakery',
          'O que pedir no bar ou na padaria',
        ],
        body: [
          [
            'A la mañana pedí bizcochos surtidos y probá un corneto salado junto a una margarita de crema. Al mediodía buscá una milanesa al pan o una pascualina de acelga y huevo. Para compartir, pedí una pizza con muzzarella y una porción de fainá, la masa de harina de garbanzos que muchos ponen encima.',
            'Start the day with mixed bizcochos, including a savory crescent and a custard pastry. At lunch try a breaded steak sandwich or pascualina, a chard and egg pie. Share a mozzarella pizza topped with a wedge of fainá, a thin chickpea flatbread.',
            'De manhã peça bizcochos variados e prove um corneto salgado e uma margarita de creme. No almoço procure uma milanesa no pão ou pascualina de acelga e ovo. Divida uma pizza de muçarela com fainá, uma massa fina de grão-de-bico que muita gente coloca por cima.',
          ],
          [
            'El domingo también es día de ravioles con tuco. Para el postre, probá flan con dulce de leche o Martín Fierro, una tajada de queso acompañada de dulce de membrillo. En Montevideo podés recorrer el Mercado del Puerto, el Mercado Agrícola y las ferias barriales.',
            'Sunday is also a day for ravioli in tomato sauce. Finish with flan and dulce de leche or Martín Fierro, cheese with quince paste. In Montevideo explore Mercado del Puerto, Mercado Agrícola and neighborhood markets.',
            'Domingo também é dia de ravióli com molho de tomate. Termine com pudim e doce de leite ou Martín Fierro, queijo com marmelada. Em Montevidéu visite o Mercado del Puerto, o Mercado Agrícola e as feiras de bairro.',
          ],
        ],
        links: [
          ['Cafés', '/conocer-uruguay#cafes'],
          ['Delivery', '/vivir#delivery'],
        ],
      },
      {
        id: 'soca',
        heading: ['La cocina de Hugo Soca', 'Hugo Soca’s home cooking', 'A cozinha de Hugo Soca'],
        body: [
          [
            'En Nuestras recetas de siempre, Hugo Soca recoge sabores de su infancia en el campo. Empezá por su pasta frola de membrillo y mirá cómo arma el enrejado. Las seis recetas de abajo son versiones caseras de NomadUY. Los enlaces llevan a las preparaciones del chef.',
            'In Nuestras recetas de siempre, Hugo Soca revisits his rural childhood. Start with his quince tart and look at its lattice crust. The six recipes below are NomadUY home versions. Follow the links for the chef’s own recipes in Spanish.',
            'Em Nuestras recetas de siempre, Hugo Soca revisita a infância no campo. Comece pela pasta frola de marmelo e observe a cobertura trançada. As seis receitas abaixo são versões caseiras da NomadUY. Os links levam às receitas do chef em espanhol.',
          ],
        ],
        links: [
          ['Hugo Soca · Recetas', 'https://www.hugosoca.com/novedades'],
          ['Pasta frola', 'https://www.hugosoca.com/novedades/pasta-frola'],
          ['Libros', 'https://www.hugosoca.com/libros-de-hugo-soca/libros'],
        ],
      },
      {
        id: 'asado',
        heading: [
          'Asado de tira con chimichurri · 4 personas',
          'Grilled beef ribs with chimichurri · serves 4',
          'Assado de tira com chimichurri · 4 pessoas',
        ],
        body: [
          [
            'Prepará 1,6 kg de asado de tira de unos 4 cm de espesor y sal gruesa. Para la salsa mezclá 4 cucharadas de perejil picado, 1 diente de ajo picado, 1 cucharadita de orégano, una pizca de ají molido, 2 cucharadas de vinagre y 6 de aceite. Dejala reposar en la heladera.',
            'Use 1.6 kg of cross-cut beef ribs about 4 cm thick and coarse salt. Mix 4 tbsp chopped parsley, 1 minced garlic clove, 1 tsp oregano, a pinch of chili flakes, 2 tbsp vinegar and 6 tbsp oil. Refrigerate the sauce while you grill.',
            'Separe 1,6 kg de costela bovina em tiras com cerca de 4 cm e sal grosso. Misture 4 colheres de sopa de salsa picada, 1 dente de alho picado, 1 colher de chá de orégano, uma pitada de pimenta, 2 colheres de vinagre e 6 de azeite. Deixe o molho na geladeira.',
          ],
          [
            'Al aire libre, repartí brasas sin llama bajo la parrilla. Salá la carne y empezá del lado del hueso, a calor moderado. A los 35 minutos revisá la base y girá cuando esté dorada. Medí en la parte más gruesa sin tocar el hueso. Para cortes enteros de vacuno alcanzá al menos 63 °C y dejá reposar 3 minutos. Serví la salsa aparte.',
            'Outdoors, spread glowing embers under the grill. Salt the ribs and start bone down over moderate heat. Check after 35 minutes and turn when browned. Measure the thickest part away from bone. For whole beef cuts reach at least 63 °C and rest for 3 minutes. Serve the sauce separately.',
            'Ao ar livre, distribua brasas sem chama sob a grelha. Salgue a carne e comece com o osso para baixo em calor moderado. Confira após 35 minutos e vire quando dourar. Meça a parte mais grossa sem encostar no osso. Para cortes bovinos inteiros, atinja pelo menos 63 °C e deixe descansar por 3 minutos. Sirva o molho à parte.',
          ],
        ],
        links: [
          [
            'USDA · Temperaturas',
            'https://ask.fsis.usda.gov/article/Esta-cocido-un-alimento-que-ha--alcanzado-una-temperatura-adecuada',
          ],
        ],
      },
      {
        id: 'chivito',
        heading: [
          'Chivito canadiense · 2 sándwiches',
          'Chivito canadiense · 2 sandwiches',
          'Chivito canadense · 2 sanduíches',
        ],
        body: [
          [
            'Usá 2 panes blandos, 2 churrascos finos de lomo de 120 g, 2 fetas de jamón, 2 de muzzarella, 2 huevos, 4 tiras de panceta, tomate, lechuga y mayonesa.',
            'Use 2 soft rolls, two thin 120 g beef tenderloin steaks, 2 slices each of ham and mozzarella, 2 eggs, 4 bacon strips, tomato, lettuce and mayonnaise.',
            'Use 2 pães macios, 2 bifes finos de filé-mignon de 120 g, 2 fatias de presunto, 2 de muçarela, 2 ovos, 4 tiras de bacon, tomate, alface e maionese.',
          ],
          [
            'Dorá la panceta y cociná los huevos hasta que cuajen por completo. Sellá los churrascos de ambos lados, cubrí con jamón y queso y tapá hasta fundir. Comprobá la cocción y el reposo indicados para el asado. Tostá el pan y armá las capas con mayonesa, hojas, tomate, carne, panceta y huevo. Al plato, cambiá el pan por papas fritas.',
            'Crisp the bacon and cook the eggs until fully set. Sear both sides of the steaks, top with ham and cheese and cover to melt. Follow the beef temperature and resting guidance above. Toast the rolls and layer with mayo, greens, tomato, beef, bacon and egg. For chivito al plato, swap bread for fries.',
            'Doure o bacon e cozinhe os ovos até firmarem por completo. Grelhe os bifes dos dois lados, cubra com presunto e queijo e tampe para derreter. Siga a temperatura e o descanso indicados para o assado. Torre os pães e monte com maionese, folhas, tomate, carne, bacon e ovo. Na versão ao prato, troque o pão por batatas fritas.',
          ],
        ],
        links: [],
      },
      {
        id: 'empanadas',
        heading: [
          'Empanadas de carne al horno · 12 unidades',
          'Baked beef empanadas · makes 12',
          'Empanadas de carne assadas · 12 unidades',
        ],
        body: [
          [
            'Para 12 tapas de empanada usá 400 g de carne picada, 2 cebollas, medio morrón, 1 cucharada de aceite, 2 huevos duros, 8 aceitunas sin carozo, 1 cucharadita de pimentón, una pizca de comino y sal.',
            'For 12 pastry rounds use 400 g ground beef, 2 onions, half a bell pepper, 1 tbsp oil, 2 hard-boiled eggs, 8 pitted olives, 1 tsp paprika, a pinch of cumin and salt.',
            'Para 12 discos de massa, use 400 g de carne moída, 2 cebolas, meio pimentão, 1 colher de sopa de óleo, 2 ovos cozidos, 8 azeitonas sem caroço, 1 colher de chá de páprica, uma pitada de cominho e sal.',
          ],
          [
            'Rehogá las verduras picadas 10 minutos. Sumá carne y condimentos, separá los grumos y cociná hasta alcanzar 72 °C. Extendé en una fuente baja y refrigerá. Agregá huevo y aceitunas picados. Repartí, humedecé los bordes, cerrá con repulgue y horneá a 200 °C unos 20 minutos hasta dorar y calentar bien el centro.',
            'Soften the chopped vegetables in oil for 10 minutes. Add beef and spices, break up lumps and cook to 72 °C. Spread in a shallow dish and refrigerate. Fold in chopped eggs and olives. Divide among rounds, wet the edges, crimp and bake at 200 °C for about 20 minutes until golden and hot throughout.',
            'Refogue os legumes picados por 10 minutos. Junte carne e temperos, desfaça os grumos e cozinhe até 72 °C. Espalhe em travessa rasa e leve à geladeira. Junte ovos e azeitonas picados. Recheie, umedeça as bordas, dobre e feche. Asse a 200 °C por cerca de 20 minutos até dourar e aquecer bem o centro.',
          ],
        ],
        links: [],
      },
      {
        id: 'guiso',
        heading: [
          'Guiso carrero · 4 platos',
          'Guiso carrero, country stew · serves 4',
          'Guiso carrero, ensopado do campo · 4 porções',
        ],
        body: [
          [
            'Dorá 500 g de aguja en cubos en 2 cucharadas de aceite. Agregá una cebolla y un morrón picados, 2 tomates rallados y pimentón. Cubrí con 1 litro de caldo y cociná tapado a fuego bajo 45 minutos o hasta que la carne esté tierna.',
            'Brown 500 g diced beef chuck in 2 tbsp oil. Add a chopped onion and bell pepper, 2 grated tomatoes and paprika. Add 1 liter of stock and simmer covered for 45 minutes or until tender.',
            'Doure 500 g de acém em cubos em 2 colheres de óleo. Junte uma cebola e um pimentão picados, 2 tomates ralados e páprica. Cubra com 1 litro de caldo e cozinhe tampado em fogo baixo por 45 minutos ou até amaciar.',
          ],
          [
            'Incorporá 2 papas y 300 g de zapallo en cubos. A los 10 minutos agregá 150 g de fideos cortos. Revolvé y añadí caldo caliente si hace falta. Cuando estén a punto apagá, ajustá la sal y dejá reposar 5 minutos.',
            'Add 2 diced potatoes and 300 g diced squash. After 10 minutes add 150 g short pasta. Stir and top up with hot stock as needed. When tender, adjust salt and rest for 5 minutes off the heat.',
            'Junte 2 batatas e 300 g de abóbora em cubos. Depois de 10 minutos acrescente 150 g de macarrão curto. Mexa e complete com caldo quente se necessário. Quando cozinhar, desligue, ajuste o sal e descanse por 5 minutos.',
          ],
        ],
        links: [],
      },
      {
        id: 'tortas',
        heading: [
          'Tortas fritas para el mate · 8 unidades',
          'Tortas fritas with mate · makes 8',
          'Tortas fritas para o mate · 8 unidades',
        ],
        body: [
          [
            'Mezclá 350 g de harina, 1 cucharadita de sal, 1 de polvo de hornear y 40 g de grasa derretida. Integrá unos 170 ml de agua tibia de a poco. Amasá 5 minutos y dejá descansar 20. Dividí en ocho, estirá discos finos y abrí un agujerito en el centro. Freí en aceite a 175 °C hasta dorar de ambos lados. Escurrí y serví con azúcar si te gusta.',
            'Mix 350 g flour, 1 tsp each of salt and baking powder and 40 g melted lard. Gradually add about 170 ml warm water. Knead 5 minutes, rest 20, divide into eight thin discs and pierce the centers. Fry in oil at 175 °C until golden on both sides. Drain and sprinkle with sugar if desired.',
            'Misture 350 g de farinha, 1 colher de chá de sal, 1 de fermento químico e 40 g de banha derretida. Adicione aos poucos cerca de 170 ml de água morna. Sove por 5 minutos e descanse por 20. Abra oito discos finos e fure o centro. Frite em óleo a 175 °C até dourar dos dois lados. Escorra e sirva com açúcar se quiser.',
          ],
        ],
        links: [],
      },
      {
        id: 'arroz',
        heading: ['Arroz con leche · 6 porciones', 'Arroz con leche · serves 6', 'Arroz-doce · 6 porções'],
        body: [
          [
            'Poné en una olla 1 litro de leche, 120 g de arroz, una tira de cáscara de limón y una rama de canela. Cociná a fuego bajo, revolviendo seguido, unos 30 minutos. Cuando el arroz esté tierno agregá 90 g de azúcar y cociná 5 minutos más. Retirá los aromáticos. Serví tibio con canela o repartí en potes y refrigerá enseguida.',
            'Combine 1 liter of milk, 120 g rice, a strip of lemon peel and a cinnamon stick. Simmer gently, stirring often, for about 30 minutes. When the rice is tender, stir in 90 g sugar and cook 5 more minutes. Remove peel and cinnamon. Serve warm or portion into cups and refrigerate promptly.',
            'Leve ao fogo 1 litro de leite, 120 g de arroz, uma tira de casca de limão e uma canela em pau. Cozinhe em fogo baixo por cerca de 30 minutos mexendo sempre. Com o arroz macio, acrescente 90 g de açúcar e cozinhe por mais 5 minutos. Retire a casca e a canela. Sirva morno ou divida em potes e leve logo à geladeira.',
          ],
        ],
        links: [],
      },
    ],
    summary: [
      'Del asado de domingo al guiso de olla. Seis recetas para cocinar en casa, ideas para pedir en un bar y lecturas de Hugo Soca.',
      'From Sunday barbecue to a one-pot stew. Six recipes to cook at home, tips for ordering at a bar and reading from Hugo Soca.',
      'Do churrasco de domingo ao ensopado de panela. Seis receitas para fazer em casa, dicas de bar e leituras de Hugo Soca.',
    ],
  },
  {
    slug: 'bodegas-y-vinos',
    title: ['Bodegas y vinos de Uruguay', 'Uruguay’s wineries and wines', 'Vinícolas e vinhos do Uruguai'],
    sections: [
      {
        id: 'inavi',
        heading: ['Por dónde empezar · INAVI', 'Start here · INAVI', 'Por onde começar · INAVI'],
        body: [
          [
            'El Instituto Nacional de Vitivinicultura (INAVI) y Uruguay Wine son buenos puntos de partida para ubicar bodegas y consultar variedades. En una degustación, compará un Tannat joven con uno criado en barrica. Prestá atención a la sensación de sequedad que dejan los taninos. Para un blanco, probá un Albariño con pescado de la costa.',
            'Use the national wine institute INAVI and Uruguay Wine to find producers and grape varieties. Taste a young Tannat alongside an oak-aged one and notice the drying sensation of the tannins. Try a white Albariño with local fish.',
            'Use o Instituto Nacional de Vitivinicultura (INAVI) e Uruguay Wine para localizar vinícolas e conhecer as uvas. Compare um Tannat jovem com outro que passou por barrica e perceba a sensação de secura dos taninos. Experimente um Albariño com peixe do litoral.',
          ],
        ],
        links: [
          ['INAVI', 'https://www.inavi.com.uy/'],
          ['Uruguay Wine · Variedades', 'https://uruguay.wine/es/variedades/'],
          ['Uruguay Wine · Bodegas', 'https://uruguay.wine/es/bodegas'],
        ],
      },
      {
        id: 'casa-tannat',
        heading: ['Artigas · Casa Tannat en Piedra Pintada', 'Artigas · Casa Tannat in Piedra Pintada', 'Artigas · Casa Tannat em Piedra Pintada'],
        body: [
          [
            'En el valle de la Gruta de la Marcela, cerca de la frontera con Brasil, Casa Tannat ofrece un paseo entre las vides que termina en el mirador con una copa de Tannat o Albariño.',
            'In the Gruta de la Marcela valley near the Brazilian border, Casa Tannat offers a vineyard walk that ends at the lookout with a glass of Tannat or Albariño.',
            'No vale da Gruta de la Marcela, perto da fronteira com o Brasil, a Casa Tannat oferece uma caminhada pelo vinhedo que termina no mirante com uma taça de Tannat ou Albariño.',
          ],
          [
            'Si querés comparar estilos, reservá la cata de tres vinos con tablas y pan casero. Preguntá si podés probar el Tannat 398 sin barrica junto al Reserva 717. Para quedarte a almorzar, reservá también en el restaurante.',
            'To compare styles, book the three-wine tasting with sharing boards and homemade bread. Ask if you can try the unoaked Tannat 398 alongside Reserva 717. Book a table if you plan to stay for lunch.',
            'Para comparar estilos, reserve a degustação de três vinhos com tábuas de frios e pão caseiro. Pergunte se dá para provar o Tannat 398 sem passagem por barrica ao lado do Reserva 717. Para ficar para o almoço, reserve também uma mesa no restaurante.',
          ],
        ],
        links: [
          ['Casa Tannat', 'https://www.casatannat.com/reservas'],
          ['WhatsApp · +598 92 465 056', 'https://wa.me/59892465056'],
          ['INAVI · Casa Tannat', 'https://www.inavi.com.uy/bodega/casa-tannat/'],
        ],
      },
      {
        id: 'rivera',
        heading: [
          'Rivera · Cerro Chapeu y Viñas del 636',
          'Rivera · Cerro Chapeu and Viñas del 636',
          'Rivera · Cerro Chapeu e Viñas del 636',
        ],
        body: [
          [
            'En la frontera con Brasil, reservá una experiencia de vino y paisaje en Cerro Chapeu, sobre el camino de la línea divisoria. En Viñas del 636, en el km 7 de la carretera Héctor Gutiérrez Ruiz, consultá por la recorrida familiar del viñedo, la bodega y la cava.',
            'On the Brazilian border, book a landscape and wine experience at Cerro Chapeu along the border road. At Viñas del 636, at km 7 on Héctor Gutiérrez Ruiz road, ask about a family-led tour of the vineyard, winery and cellar.',
            'Na fronteira com o Brasil, reserve a experiência de vinho e paisagem na Cerro Chapeu, na linha divisória. Na Viñas del 636, no km 7 da estrada Héctor Gutiérrez Ruiz, consulte o passeio familiar pelo vinhedo, pela vinícola e pela cave.',
          ],
          [
            'Si tenés un fin de semana, dedicá un día a la frontera y otro al Valle del Lunarejo. Coordiná los traslados rurales por adelantado y elegí un conductor que no tome alcohol.',
            'With a weekend, spend one day near the border and a second in Valle del Lunarejo. Arrange rural transfers in advance and choose a driver who will not drink.',
            'Se tiver um fim de semana, dedique um dia à fronteira e outro ao Valle del Lunarejo. Combine o transporte rural com antecedência e escolha um motorista que não beba.',
          ],
        ],
        links: [
          [
            'Cerro Chapeu',
            'https://www.cerrochapeu.com/products/experiencia-de-vino-y-paisaje-en-cerro-chapeu',
          ],
          ['Viñas del 636 · Rivera', 'https://uruguay.wine/es/enoturismo/rivera/'],
          ['Valle del Lunarejo', '/conocer-uruguay?ruta=villa-pancha-lunarejo'],
        ],
      },
      {
        id: 'salto',
        heading: ['Salto y el río Uruguay', 'Salto and the Uruguay River', 'Salto e o rio Uruguai'],
        body: [
          [
            'En Salto Chico, junto al río Uruguay, predomina el Tannat. La oficina de turismo también incluye a Bertolini & Broglio y Cattani-Orihuela. Consultá qué establecimientos reciben visitantes en tus fechas y si podés recorrer las vides antes de la cata. Al día siguiente podés conocer una almazara salteña.',
            'Tannat predominates at Salto Chico on the Uruguay River. The local tourism office also lists Bertolini & Broglio and Cattani-Orihuela. Ask who hosts visitors on your dates and whether a vineyard walk is included. Consider an olive mill the following day.',
            'Na Salto Chico, à beira do rio Uruguai, predomina o Tannat. O turismo local também lista Bertolini & Broglio e Cattani-Orihuela. Confirme quais recebem visitantes nas suas datas e se há passeio pelo vinhedo. No dia seguinte visite um lagar de azeite.',
          ],
        ],
        links: [
          ['Turismo Salto', 'https://turismo.salto.gub.uy/sitios-de-interes/bodegas'],
          ['Salto Chico', 'https://www.saltochico.com.uy/vinas-bodegas.php'],
          ['Cata · Visit Salto', 'https://visitsalto.com/es/reservar/bodega.html'],
        ],
      },
      {
        id: 'carmelo',
        heading: [
          'Colonia · una escapada a Carmelo',
          'Colonia · a Carmelo getaway',
          'Colonia · um passeio por Carmelo',
        ],
        body: [
          [
            'Desde Carmelo, consultá a El Legado en Colonia Estrella o a Zubizarreta cerca de la Calera de las Huérfanas. Si querés combinar vino y aceite, reservá una visita al Olivar Longo. Dejá margen para almorzar y recorrer los caminos rurales.',
            'From Carmelo, try El Legado in Colonia Estrella or Zubizarreta near Calera de las Huérfanas. Pair a winery with a visit to Olivar Longo. Leave time for lunch and country roads.',
            'Saindo de Carmelo, consulte El Legado em Colonia Estrella ou Zubizarreta perto da Calera de las Huérfanas. Para combinar vinho e azeite, reserve uma visita ao Olivar Longo. Deixe tempo para almoçar e percorrer as estradas rurais.',
          ],
        ],
        links: [
          ['Uruguay Wine · Carmelo', 'https://uruguay.wine/es/enoturismo/carmelo/'],
          ['Olivar Longo', 'https://enoturismocarmelo.com.uy/olives/longo'],
        ],
      },
      {
        id: 'sur',
        heading: [
          'Montevideo, Canelones y Maldonado',
          'Montevideo, Canelones and Maldonado',
          'Montevidéu, Canelones e Maldonado',
        ],
        body: [
          [
            'Desde Montevideo, mirá las degustaciones de Bouza o el restaurante de Pizzorno Family Estates en Canelones. En Maldonado, Bodega Garzón ofrece experiencias en el viñedo. Consultá el idioma del recorrido, el traslado de regreso y si el almuerzo está incluido.',
            'From Montevideo, look at Bouza tastings or the restaurant at Pizzorno Family Estates in Canelones. In Maldonado, Bodega Garzón offers vineyard experiences. Check tour language, return transport and whether lunch is included.',
            'De Montevidéu, veja as degustações da Bouza e o restaurante da Pizzorno Family Estates em Canelones. Em Maldonado, a Bodega Garzón oferece experiências no vinhedo. Confirme idioma, transporte de volta e se o almoço está incluído.',
          ],
        ],
        links: [
          ['Bouza · Montevideo', 'https://uruguay.wine/es/enoturismo/montevideo/tours-de-degustacion/'],
          ['Pizzorno · Canelones', 'https://uruguay.wine/es/enoturismo/canelones/restaurante/'],
          ['Bodega Garzón', 'https://bodegagarzon.com/es/turismo-experiencias-garzon/'],
        ],
      },
      {
        id: 'premios',
        heading: [
          'Qué etiquetas buscar · Vinalies 2023',
          'Which bottles to look for · Vinalies 2023',
          'Rótulos para procurar · Vinalies 2023',
        ],
        body: [
          [
            'El Gran Guarda Tannat Cabernet Sauvignon 2021 de H. Stagnari recibió Grand Or en Burdeos. También ganaron oro Abuelo Domingo Tannat 2022 de Leonardo Falcone y Tannat Viejo 2019 de H. Stagnari. Los reconocimientos corresponden a esas cosechas. Si no las encontrás, preguntá qué cambió en la añada disponible.',
            'H. Stagnari’s Gran Guarda Tannat Cabernet Sauvignon 2021 received Grand Or in Bordeaux. Gold medals also went to Leonardo Falcone’s Abuelo Domingo Tannat 2022 and H. Stagnari’s Tannat Viejo 2019. Awards apply to those vintages. Ask how the current vintage differs.',
            'O Gran Guarda Tannat Cabernet Sauvignon 2021 da H. Stagnari recebeu Grand Or em Bordeaux. Também ganharam ouro o Abuelo Domingo Tannat 2022 de Leonardo Falcone e o Tannat Viejo 2019 da H. Stagnari. Os prêmios são dessas safras. Pergunte como a safra disponível se diferencia.',
          ],
        ],
        links: [['INAVI · Vinalies 2023', 'https://www.inavi.com.uy/vino-premiado/vinalies/']],
      },
    ],
    summary: [
      'Del Tannat de la frontera al Albariño de la costa. Elegí una zona, conocé sus bodegas y armá una visita con tiempo para recorrer el viñedo.',
      'From Tannat on the border to coastal Albariño. Pick a region and plan a visit with time to walk the vineyards.',
      'Do Tannat da fronteira ao Albariño do litoral. Escolha uma região e reserve tempo para caminhar entre as videiras.',
    ],
  },
  {
    slug: 'olivicultura-y-olivares',
    title: [
      'Olivicultura y paseos por olivares',
      'Olive oil and grove visits in Uruguay',
      'Olivicultura e passeios por olivais',
    ],
    sections: [
      {
        id: 'asolur',
        heading: [
          'ASOLUR y el aceite de oliva virgen extra',
          'ASOLUR and extra virgin olive oil',
          'ASOLUR e o azeite extravirgem',
        ],
        body: [
          [
            'La Asociación Olivícola Uruguaya (ASOLUR) reúne al sector y difunde información sobre producción y certificaciones. En una almazara podés seguir el recorrido de la aceituna desde la limpieza y molienda hasta el batido de la pasta y la separación del aceite por centrifugación.',
            'The Uruguayan olive association ASOLUR shares production and certification information. At a mill, trace the olives through cleaning, crushing, gentle mixing of the paste and separation of the oil by centrifuge.',
            'A associação uruguaia ASOLUR reúne o setor e divulga informações sobre produção e certificações. No lagar, acompanhe a limpeza, a moagem das azeitonas, a mistura da pasta e a separação do azeite por centrifugação.',
          ],
        ],
        links: [
          ['ASOLUR', 'https://asolur.org.uy/'],
          ['ASOLUR · Elaboración', 'https://asolur.org.uy/como-se-elabora/'],
          ['ASOLUR · Certificaciones', 'https://asolur.org.uy/certificaciones/'],
        ],
      },
      {
        id: 'este',
        heading: [
          'Maldonado · dos paseos entre sierras',
          'Maldonado · two outings in the hills',
          'Maldonado · dois passeios pelas serras',
        ],
        body: [
          [
            'En Olivos de las Ánimas, la visita incluye el olivar, la almazara y la degustación de Arbequina, Picual y Coratina. Es un buen lugar para descubrir cuánto cambia el aceite según la variedad.',
            'Olivos de las Ánimas offers a grove and mill tour with Arbequina, Picual and Coratina tastings. Compare how the olive variety changes the oil.',
            'Na Olivos de las Ánimas, a visita inclui olival, lagar e degustação de Arbequina, Picual e Coratina. Compare como a variedade muda o azeite.',
          ],
          [
            'Colinas de Garzón propone una cata de tres aceites con pan, aceitunas y nueces pecán. Para combinar olivares y bodegas, consultá el Camino de la Vid y los Olivos de Maldonado.',
            'Colinas de Garzón offers three oils with bread, olives and pecans. Follow Maldonado’s Camino de la Vid y los Olivos to pair vineyards with olive groves.',
            'A Colinas de Garzón oferece três azeites com pão, azeitonas e nozes-pecã. Consulte o Camino de la Vid y los Olivos de Maldonado para combinar vinícolas e olivais.',
          ],
        ],
        links: [
          ['Olivos de las Ánimas', 'https://www.olivosdelasanimas.com.uy/oleoturismo/'],
          ['Colinas de Garzón', 'https://colinasdegarzon.com/turismo/'],
          ['Camino de la Vid y los Olivos', 'https://maldonado.gub.uy/camino-vid-los-olivos'],
        ],
      },
      {
        id: 'litoral',
        heading: [
          'Litoral · Carmelo y Salto',
          'Western Uruguay · Carmelo and Salto',
          'Litoral oeste · Carmelo e Salto',
        ],
        body: [
          [
            'Cerca de Carmelo, Olivar Longo es una almazara familiar. En Salto, Visit Salto propone recorrer el olivar, conocer la planta y catar tres variedades. Son paseos para viajes distintos. Si querés ver la molienda en marcha, consultá antes de reservar por las fechas de cosecha de ese año.',
            'Near Carmelo, Olivar Longo is a family mill. Farther north, Visit Salto offers a grove, mill and three-variety tasting. Plan these as separate outings. To see the mill running, ask about this year’s harvest before booking.',
            'Perto de Carmelo, o Olivar Longo é um lagar familiar. Mais ao norte, Visit Salto oferece uma visita ao olival e à fábrica com degustação de três variedades. Planeje passeios separados e confirme a época da colheita para ver o lagar funcionando.',
          ],
        ],
        links: [
          ['Olivar Longo', 'https://enoturismocarmelo.com.uy/olives/longo'],
          ['Visit Salto · Oliva', 'https://visitsalto.com/es/reservar/aceite-de-oliva.html'],
        ],
      },
      {
        id: 'cata',
        heading: ['Una cata en casa', 'A tasting at home', 'Degustação em casa'],
        body: [
          [
            'Serví una cucharadita de cada aceite en vasos separados. Entibiá uno entre las manos, tapalo unos segundos y olé. Probá un sorbo y anotá si te recuerda a pasto cortado, tomate o almendra. Compará amargor y picor. Después probá los aceites sobre el mismo pan o tomate.',
            'Pour a teaspoon of each oil into separate glasses. Warm one in your hands, cover briefly and smell. Taste a little and look for fresh grass, tomato or almond aromas. Compare bitterness and peppery sensations. Then try each oil on the same bread or tomato.',
            'Sirva uma colher de chá de cada azeite em copos separados. Aqueça um com as mãos, tampe por alguns segundos e cheire. Prove e procure notas de grama, tomate ou amêndoa. Compare amargor e picância. Depois experimente com o mesmo pão ou tomate.',
          ],
          [
            'Al comprar, mirá el origen, la fecha de cosecha si figura y el tamaño del envase. Elegí uno que puedas consumir pronto y guardalo bien cerrado, lejos de la luz y del calor de la cocina.',
            'Check origin, harvest date if listed and bottle size. Choose a size you will use soon and keep it tightly sealed away from light and heat.',
            'Confira origem, data de colheita quando informada e tamanho da embalagem. Escolha um volume que consuma logo e guarde bem fechado, longe de luz e calor.',
          ],
        ],
        links: [],
      },
    ],
    summary: [
      'Del árbol a la almazara. Cuatro paseos para conocer el aceite de oliva virgen extra uruguayo y aprender a catarlo.',
      'From tree to mill. Four outings to discover and taste Uruguayan extra virgin olive oil.',
      'Da árvore ao lagar. Quatro passeios para conhecer e degustar o azeite extravirgem uruguaio.',
    ],
  },
  {
    slug: 'carne-uruguaya',
    title: [
      'Carne uruguaya, cortes y exportaciones',
      'Uruguayan beef, cuts and exports',
      'Carne uruguaia, cortes e exportações',
    ],
    sections: [
      {
        id: 'cortes',
        heading: [
          'Cómo elegir un corte en la parrilla',
          'Choosing a cut at a parrilla',
          'Como escolher um corte na parrilla',
        ],
        body: [
          [
            'Si van dos, pidan asado de tira y vacío para compartir. El primero cruza las costillas y se sirve con hueso. El vacío es un corte de la pared abdominal con fibras largas. Probalo cortado fino en sentido contrario a la fibra.',
            'For two, share asado de tira and vacío. The first is beef ribs sliced across the bones. Vacío comes from the abdominal wall and has long fibers. Try it thinly sliced across the grain.',
            'Para duas pessoas, peçam assado de tira e vazio para dividir. O primeiro é cortado transversalmente às costelas e servido com osso. O vazio vem da parede abdominal e tem fibras longas. Experimente fatias finas contra as fibras.',
          ],
          [
            '¿Preferís un bife sin hueso? Probá el ojo de bife si te gusta la grasa entreverada o el lomo si buscás algo magro. Para salir del vacuno, preguntá si hay cordero. Antes de pedir, consultá el tamaño de la porción y si incluye guarnición.',
            'For a boneless steak try ojo de bife (ribeye) for marbling or lomo (tenderloin) for a leaner cut. Ask about cordero for local lamb. Check portion sizes and whether sides are included.',
            'Para um bife sem osso, peça ojo de bife se gostar de marmoreio ou lomo (filé mignon) se preferir uma carne magra. Para variar, pergunte pelo cordeiro. Confira o tamanho da porção e se inclui acompanhamento.',
          ],
        ],
        links: [['Asado · Chimichurri', '/guias/gastronomia-uruguaya#asado']],
      },
      {
        id: 'trazabilidad',
        heading: [
          'Del campo al frigorífico · trazabilidad',
          'From pasture to processing · traceability',
          'Do campo ao frigorífico · rastreabilidade',
        ],
        body: [
          [
            'En Uruguay, las caravanas identifican a cada bovino. El registro de los movimientos permite reconstruir por qué establecimientos pasó el animal. Si te interesa la alimentación, preguntá además si la terminación fue a pasto o a grano. La identificación por sí sola no certifica una dieta.',
            'Ear tags identify each animal. Movement records show which farms it passed through. If diet matters to you, ask whether it was grass or grain finished. Identification alone does not certify a feeding method.',
            'Os brincos identificam cada bovino. Os registros de movimentação permitem saber por quais propriedades o animal passou. Se a alimentação importa para você, pergunte se a terminação foi a pasto ou com grãos. A identificação por si só não certifica a dieta.',
          ],
        ],
        links: [
          [
            'MGAP · Trazabilidad',
            'https://www.gub.uy/ministerio-ganaderia-agricultura-pesca/trazabilidad-ganado-bovino',
          ],
        ],
      },
      {
        id: 'mercados',
        heading: [
          'Quién compra carne bovina uruguaya · 2025',
          'Who bought Uruguayan beef in 2025?',
          'Quem comprou carne bovina uruguaia em 2025?',
        ],
        body: [
          [
            'En 2025 la carne bovina fue el principal producto de exportación de Uruguay. Sumó US$ 2.680 millones, un 33 % más que en 2024, y representó el 20 % de las exportaciones de bienes según Uruguay XXI.',
            'Beef was Uruguay’s top goods export in 2025. Uruguay XXI reported US$2.68 billion, up 33% from 2024 and accounting for 20% of goods exports.',
            'Em 2025 a carne bovina liderou as exportações uruguaias. Segundo o Uruguay XXI, foram US$ 2,68 bilhões, alta de 33% sobre 2024 e 20% das exportações de bens.',
          ],
          [
            'Estados Unidos lideró en dólares con 121.000 toneladas. China compró más volumen, 151.000 toneladas, y la Unión Europea recibió 52.000. El valor por tonelada varía según los cortes y la proporción de carne enfriada o congelada.',
            'The US led by value with 121,000 tonnes. China bought the largest volume at 151,000 tonnes, and the EU received 52,000. Value per tonne varies with the cuts and the mix of chilled and frozen beef.',
            'Os EUA lideraram em valor com 121 mil toneladas. A China comprou o maior volume, 151 mil toneladas, e a União Europeia recebeu 52 mil. O valor por tonelada varia conforme os cortes e a proporção de carne resfriada ou congelada.',
          ],
        ],
        links: [
          [
            'Uruguay XXI · 2025',
            'https://www.uruguayxxi.gub.uy/es/centro-informacion/articulo/informe-anual-de-comercio-exterior-de-uruguay-2025/',
          ],
          [
            'Uruguay XXI · PDF',
            'https://www.uruguayxxi.gub.uy/uploads/informacion/890614748b4005fe1716e7230f1619e0572c2dc6.pdf#page=8',
          ],
        ],
      },
      {
        id: 'inac',
        heading: [
          'Carne bovina y ovina · avance al 5 de diciembre de 2026',
          'Beef and sheep meat · through December 5, 2026',
          'Carne bovina e ovina · parcial até 5 de dezembro de 2026',
        ],
        body: [
          [
            'Entre el 1.º de enero y el 5 de diciembre, el Instituto Nacional de Carnes (INAC) registró exportaciones bovinas por 318.633 toneladas y US$ 2.591 millones. En el mismo período de 2025 se habían enviado 369.468 toneladas. Aunque bajó el volumen, el ingreso subió 2,1 % al aumentar el valor medio por tonelada.',
            'From January 1 to December 5, Uruguay’s National Meat Institute (INAC) recorded 318,633 tonnes of beef exports worth US$2.591 billion. In the same period in 2025, shipments totaled 369,468 tonnes. Higher average value per tonne lifted revenue by 2.1% despite lower volumes.',
            'De 1º de janeiro a 5 de dezembro, o Instituto Nacional de Carnes (INAC) registrou exportações bovinas de 318.633 toneladas por US$ 2,591 bilhões. No mesmo período de 2025 foram 369.468 toneladas. Mesmo com menor volume, a receita cresceu 2,1% com o aumento do valor médio por tonelada.',
          ],
          [
            'En carne ovina fueron 6.303 toneladas por US$ 54,4 millones. El ingreso cayó 15,7 % frente al mismo período de 2025. Las toneladas corresponden al peso del producto embarcado y las cifras son parciales.',
            'Sheep meat exports reached 6,303 tonnes worth US$54.4 million, down 15.7% in value year over year. Both series use shipped product weight and cover only part of the year.',
            'A carne ovina somou 6.303 toneladas e US$ 54,4 milhões, queda de 15,7% em valor frente ao mesmo período de 2025. As toneladas se referem ao peso do produto embarcado e os números são parciais.',
          ],
        ],
        links: [
          [
            'INAC · 05/12/2026',
            'https://www.inac.uy/innovaportal/file/18790/1/boletin-semanal----exportaciones-20261205.pdf#page=7',
          ],
        ],
      },
    ],
    summary: [
      'Qué pedir en una parrillada, cómo se sigue el recorrido del ganado y qué carne vende Uruguay al mundo.',
      'What to order at a parrilla, how cattle are tracked and where Uruguay sells its meat.',
      'O que pedir na parrilla, como funciona a rastreabilidade do gado e para onde vai a carne uruguaia.',
    ],
  },
]
