import type {Ruta} from '@/types'
import {arrivalLocale} from './arrival-links'
const themes={
 rural:['Turismo rural','Rural tourism','Turismo rural'],
 geo:['Geoturismo','Geotourism','Geoturismo'],
 border:['Frontera con Brasil','Brazil border','Fronteira com o Brasil'],
 nature:['Áreas protegidas','Protected areas','Áreas protegidas'],
 food:['Quesos y gastronomía','Cheese and food','Queijos e gastronomia'],
 horse:['Cabalgatas','Horse riding','Cavalgadas'],
 olive:['Vino y olivos','Wine and olives','Vinho e azeite'],
} as const
const routes=[
 ['tacuarembo-valle-eden','rural',2,
  ['Tacuarembó y Valle Edén: patrimonio y campo','Tacuarembó and Valle Edén: heritage and countryside','Tacuarembó e Valle Edén: patrimônio e campo'],
  ['Tacuarembó','Valle Edén','Museo Carlos Gardel'],
  [
   ['Recorré el centro de Tacuarembó y consultá la programación del Teatro Escayola. Organizá alojamiento y traslado a Valle Edén para el día siguiente.','Explore central Tacuarembó and check the Teatro Escayola programme. Arrange accommodation and transport to Valle Edén for the next day.','Conheça o centro de Tacuarembó e consulte a programação do Teatro Escayola. Organize hospedagem e transporte a Valle Edén para o dia seguinte.'],
   ['Visitá el Museo Carlos Gardel y el entorno de la antigua estación de Valle Edén. Consultá los accesos a paseos y la posibilidad de una actividad de astroturismo según agenda y clima.','Visit the Carlos Gardel Museum and the old station area in Valle Edén. Check access to local walks and whether a stargazing activity fits the schedule and weather.','Visite o Museu Carlos Gardel e o entorno da antiga estação de Valle Edén. Confira acessos aos passeios e a possibilidade de astroturismo conforme agenda e clima.'],
  ],[['Turismo de Tacuarembó','https://tacuaremboturismo.gub.uy/itinerarios-3-dias'],['Valle Edén','https://www.tacuaremboturismo.gub.uy/valle-eden'],['Destino Binacional','https://destinobinacional.com/']]],
 ['trinidad-geoparque-grutas-palacio','geo',2,
  ['Trinidad y Geoparque Grutas del Palacio','Trinidad and Grutas del Palacio Geopark','Trinidad e Geoparque Grutas del Palacio'],
  ['Trinidad','Grutas del Palacio','Geoparque Grutas del Palacio'],
  [
   ['Hacé base en Trinidad y visitá Grutas del Palacio con el recorrido habilitado. Confirmá los horarios y la modalidad de visita en el geoparque antes de salir.','Base yourself in Trinidad and take the authorised visit at Grutas del Palacio. Confirm opening times and visit arrangements with the geopark before setting out.','Use Trinidad como base e faça a visita autorizada às Grutas del Palacio. Confirme horários e modalidade de visita com o geoparque antes de sair.'],
   ['Elegí otro geositio del geoparque según sus accesos, o reservá una experiencia de campo en La Estiria. Coordiná cada visita: no todos los sitios funcionan como un parque de acceso libre.','Choose another geopark site according to access arrangements, or book a countryside experience at La Estiria. Arrange each visit: not every site operates as an open-access park.','Escolha outro geossítio conforme as condições de acesso ou reserve uma experiência rural na La Estiria. Combine cada visita: nem todos os locais funcionam como parque de acesso livre.'],
  ],[['Geoparque Grutas del Palacio','https://www.geoparque.uy/'],['Grutas del Palacio','https://www.geoparque.uy/geositios/grutas-del-palacio'],['La Estiria · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/la-estiria/']]],
 ['lavalleja-geoparque-manantiales-serranos','geo',2,
  ['Lavalleja y Geoparque Manantiales Serranos','Lavalleja and Manantiales Serranos Geopark','Lavalleja e Geoparque Manantiales Serranos'],
  ['Solís de Mataojo','Minas','Villa Serrana'],
  [
   ['Empezá por Solís de Mataojo y seguí a Minas. Consultá al geoparque por geositios visitables y recorridos guiados: Manantiales Serranos es un territorio amplio, no una sola atracción.','Start in Solís de Mataojo and continue to Minas. Ask the geopark about accessible geosites and guided routes: Manantiales Serranos is a broad territory, not a single attraction.','Comece por Solís de Mataojo e siga a Minas. Consulte o geoparque sobre geossítios visitáveis e roteiros guiados: Manantiales Serranos é um território amplo, não uma atração única.'],
   ['Dedicá el segundo día a Villa Serrana y una salida de interpretación del paisaje previamente coordinada. Elegí senderos y accesos según las indicaciones locales y las condiciones del día.','Spend the second day in Villa Serrana with a pre-arranged landscape interpretation outing. Choose trails and access points following local guidance and conditions on the day.','Dedique o segundo dia a Villa Serrana e a um passeio de interpretação da paisagem previamente combinado. Escolha trilhas e acessos conforme orientação local e condições do dia.'],
  ],[['Comisión UNESCO Uruguay · Manantiales Serranos','https://comisionunesco.org.uy/rutas-unesco/manantiales-serranos/'],['Geoparque Manantiales Serranos','https://manantialesserranos.uy/'],['Experiencias Villa Serrana · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/experiencias-villa-serrana/'],['Tito · Lavalleja','https://tito.gextuy.com/']]],
 ['artigas-safari-minero','geo',2,
  ['Artigas y la ruta del Safari Minero','Artigas and the Mining Safari route','Artigas e a rota do Safari Minero'],
  ['Artigas','Safari Minero','Talleres de ágatas y amatistas'],
  [
   ['Llegá a Artigas, recorré el centro y consultá visitas a talleres o salas de exposición de ágatas y amatistas. Reservá el Safari Minero y confirmá el punto de salida.','Arrive in Artigas, explore the centre and ask about agate and amethyst workshops or showrooms. Book the Mining Safari and confirm the departure point.','Chegue a Artigas, conheça o centro e consulte visitas a oficinas ou exposições de ágatas e ametistas. Reserve o Safari Minero e confirme o ponto de saída.'],
   ['Realizá la visita minera con el guía y las indicaciones del operador. Confirmá traslado, equipamiento, edades admitidas e inclusiones; no ingreses por tu cuenta a canteras o galerías en actividad.','Take the mining visit with the guide and follow operator instructions. Confirm transport, equipment, age requirements and inclusions; do not enter active quarries or tunnels independently.','Faça a visita mineira com guia e siga as orientações do operador. Confirme transporte, equipamentos, idades permitidas e inclusões; não entre sozinho em pedreiras ou galerias em atividade.'],
  ],[['Safari Minero · Artigas','https://safariminero.com/'],['Destino Binacional','https://destinobinacional.com/']]],
 ['bella-union-triple-frontera','border',2,
  ['Bella Unión y la triple frontera','Bella Unión and the triple border','Bella Unión e a tríplice fronteira'],
  ['Bella Unión','Río Uruguay','Rincón de Franquía'],
  [
   ['Recorré Bella Unión y su costa sobre el río Uruguay. Conocé el paisaje de la confluencia con el Cuareim y la identidad de triple frontera desde el lado uruguayo.','Explore Bella Unión and its Uruguay River waterfront. Discover the landscape where the Cuareim meets the Uruguay and the triple-border setting from the Uruguayan side.','Conheça Bella Unión e sua orla no rio Uruguai. Descubra a paisagem do encontro com o Cuareim e a identidade de tríplice fronteira pelo lado uruguaio.'],
   ['Consultá la visita al área protegida Rincón de Franquía y elegí una salida de observación de aves o interpretación del entorno. Cualquier cruce a Brasil o Argentina requiere organizarse por separado.','Ask about visiting the Rincón de Franquía protected area and choose birdwatching or a landscape interpretation outing. Arrange any crossing into Brazil or Argentina separately.','Consulte a visita à área protegida Rincón de Franquía e escolha observação de aves ou interpretação do ambiente. Organize separadamente qualquer travessia ao Brasil ou à Argentina.'],
  ],[['Bella Unión · Ministerio de Turismo','https://uruguaynatural.com/es/places/bella-union/'],['Destino Binacional','https://destinobinacional.com/']]],
 ['rivera-livramento-destino-binacional','border',2,
  ['Rivera y Livramento con Destino Binacional','Rivera and Livramento with Destino Binacional','Rivera e Livramento com Destino Binacional'],
  ['Rivera','Santana do Livramento','Plaza Internacional'],
  [
   ['Empezá por la Plaza Internacional y los centros de Rivera y Santana do Livramento. Usá Destino Binacional para consultar experiencias, gastronomía y servicios en ambos lados de la frontera.','Start at the International Square and the centres of Rivera and Santana do Livramento. Use Destino Binacional to explore experiences, food and services on both sides of the border.','Comece pela Praça Internacional e pelos centros de Rivera e Santana do Livramento. Use o Destino Binacional para consultar experiências, gastronomia e serviços nos dois lados da fronteira.'],
   ['Reservá una experiencia del directorio que encaje con tus intereses, por ejemplo bodega o paseo con guía. Confirmá itinerario, idioma y traslados; revisá los requisitos que correspondan si vas a cruzar de país.','Book a directory experience that suits your interests, such as a winery or guided outing. Confirm itinerary, language and transport, and check any requirements for crossing the border.','Reserve uma experiência do diretório conforme seus interesses, como vinícola ou passeio guiado. Confirme roteiro, idioma e transporte e confira os requisitos para cruzar a fronteira.'],
  ],[['Destino Binacional · experiencias y servicios','https://destinobinacional.com/'],['Rivera · Ministerio de Turismo','https://uruguaynatural.com/es/destinos-regiones/']]],
 ['treinta-y-tres-quebrada-turismo-rural','nature',2,
  ['Treinta y Tres, Quebrada de los Cuervos y turismo rural','Treinta y Tres, Quebrada de los Cuervos and rural tourism','Treinta y Tres, Quebrada de los Cuervos e turismo rural'],
  ['Treinta y Tres','Quebrada de los Cuervos','Sierras del Yerbal'],
  [
   ['Hacé base en Treinta y Tres o en un alojamiento rural del entorno de la Quebrada. Consultá accesos, disponibilidad y comidas antes de salir; reservá tiempo para conocer el Olimar si te alojás en la ciudad.','Stay in Treinta y Tres or at rural accommodation near the Quebrada. Check access, availability and meals in advance; allow time for the Olimar waterfront if staying in town.','Fique em Treinta y Tres ou em hospedagem rural perto da Quebrada. Consulte acesso, disponibilidade e refeições antes de sair; reserve tempo para conhecer o Olimar se ficar na cidade.'],
   ['Recorré un sendero habilitado del área protegida con la orientación que corresponda. Podés consultar propuestas rurales, gastronomía y observación de aves con prestadores de la zona, acordando dificultad y traslados.','Follow an authorised protected-area trail with the appropriate guidance. Ask local operators about rural visits, food and birdwatching, agreeing on difficulty and transport.','Percorra uma trilha autorizada da área protegida com a orientação adequada. Consulte propostas rurais, gastronomia e observação de aves com operadores locais, combinando dificuldade e transporte.'],
  ],[['Área protegida · Ministerio de Ambiente','https://www.ambiente.gub.uy/oan/snap/quebrada-de-los-cuervos-y-sierras-del-yerbal/'],['Quebrada de los Cuervos · A30Sur','https://aventura30sur.uy/quebradadeloscuervos.html'],['Turismo Rural y Natural · región Este','https://turismoruralynatural.uy/']]],
 ['valentines-estancia-los-platanos','rural',2,
  ['Valentines y Estancia Los Plátanos','Valentines and Estancia Los Plátanos','Valentines e Estancia Los Plátanos'],
  ['Valentines','Ruta 7','Estancia Los Plátanos'],
  [
   ['Coordiná una estadía o visita en Estancia Los Plátanos, en el entorno de Valentines sobre la ruta 7. Confirmá la ubicación exacta, el acceso y las comidas al reservar.','Arrange a stay or visit at Estancia Los Plátanos near Valentines on Route 7. Confirm the exact location, access and meals when booking.','Combine uma estadia ou visita na Estancia Los Plátanos, perto de Valentines na rota 7. Confirme localização exata, acesso e refeições na reserva.'],
   ['Dejá tiempo para disfrutar la vida de campo y las actividades que el establecimiento confirme para tu fecha. Este circuito es independiente de la Quebrada de los Cuervos: calculá el traslado si querés combinar ambos.','Allow time for countryside life and activities confirmed by the property for your dates. This is a separate circuit from Quebrada de los Cuervos: calculate the journey if combining them.','Reserve tempo para aproveitar a vida no campo e as atividades confirmadas pelo estabelecimento. Este circuito é separado da Quebrada de los Cuervos: calcule o deslocamento se quiser combinar os dois.'],
  ],[['Los Plátanos · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/estancia-los-platanos/']]],
 ['cardal-ruta-leche-tambo','food',1,
  ['Cardal y la Ruta de la Leche','Cardal and the Milk Route','Cardal e a Rota do Leite'],
  ['Cardal','Tambo La Oportunidad','Sur de Florida'],
  [
   ['Visitá Cardal y reservá una experiencia en Tambo La Oportunidad para conocer la producción lechera y la cocina de campo. Consultá qué actividades y comidas se ofrecen en tu fecha y organizá el traslado al tambo.','Visit Cardal and book an experience at Tambo La Oportunidad to learn about dairy farming and country cooking. Ask which activities and meals are offered on your date and arrange transport to the farm.','Visite Cardal e reserve uma experiência no Tambo La Oportunidad para conhecer a produção leiteira e a cozinha rural. Consulte as atividades e refeições da data e organize o transporte até a fazenda.'],
  ],[['Tambo La Oportunidad · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/tambo-la-oportunidad/']]],
 ['carmelo-bosque-turismo-rural','rural',2,
  ['Carmelo y La Casa del Bosque','Carmelo and La Casa del Bosque','Carmelo e La Casa del Bosque'],
  ['Carmelo','Paraje Juan González','La Casa del Bosque'],
  [
   ['Recorré Carmelo y coordiná el acceso a La Casa del Bosque, en el paraje Juan González. Elegí visita o estadía según la disponibilidad y acordá las comidas antes de llegar.','Explore Carmelo and arrange access to La Casa del Bosque in the Juan González area. Choose a visit or overnight stay according to availability and agree on meals before arrival.','Conheça Carmelo e combine o acesso à La Casa del Bosque, no paraje Juan González. Escolha visita ou estadia conforme disponibilidade e acerte as refeições antes de chegar.'],
   ['Consultá por caminatas por el monte nativo, el entorno del arroyo y productos de la zona. Seguí las indicaciones del establecimiento: los accesos rurales no deben darse por libres.','Ask about walks through native woodland, the stream area and local products. Follow property instructions: rural access should not be assumed to be unrestricted.','Consulte caminhadas pela mata nativa, entorno do arroio e produtos locais. Siga as orientações do estabelecimento: não presuma acesso livre a propriedades rurais.'],
  ],[['La Casa del Bosque · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/la-casa-del-bosque/']]],
 ['melilla-chacras-humedales','rural',1,
  ['Melilla: chacras, sabores y humedales','Melilla: farms, food and wetlands','Melilla: chácaras, sabores e áreas úmidas'],
  ['Melilla','La Macarena','Hacienda de los Lagos'],
  [
   ['Elegí una visita a La Macarena para conocer producción frutícola y naturaleza, o consultá una experiencia con caballos y comida campestre en Hacienda de los Lagos. Son propuestas distintas: reservá la que prefieras y confirmá cómo llegar.','Choose a visit to La Macarena for fruit production and nature, or ask Hacienda de los Lagos about horses and country meals. These are separate experiences: book your preferred option and confirm directions.','Escolha uma visita à La Macarena para conhecer produção de frutas e natureza ou consulte a Hacienda de los Lagos sobre cavalos e refeições rurais. São experiências diferentes: reserve sua opção e confirme como chegar.'],
  ],[['La Macarena · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/la-macarena/'],['Hacienda de los Lagos · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/hacienda-los-lagos/']]],
 ['valizas-cabalgatas-naturaleza','horse',1,
  ['Barra de Valizas: cabalgatas y paisajes rurales','Barra de Valizas: riding and rural landscapes','Barra de Valizas: cavalgadas e paisagens rurais'],
  ['Barra de Valizas','Cabalgatas Valiceras','Entorno de Laguna de Castillos'],
  [
   ['Consultá a Cabalgatas Valiceras por un recorrido adaptado a tu experiencia. Elegí el paisaje con el guía y confirmá duración, equipamiento y condiciones de salida; no se promete ingreso a todas las áreas protegidas del entorno.','Ask Cabalgatas Valiceras for a ride suited to your experience. Choose the setting with the guide and confirm duration, equipment and conditions; access to every surrounding protected area is not implied.','Consulte a Cabalgatas Valiceras sobre um passeio adequado à sua experiência. Escolha a paisagem com o guia e confirme duração, equipamento e condições; não se pressupõe entrada em todas as áreas protegidas do entorno.'],
  ],[['Cabalgatas Valiceras · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/cabalgatas-valiceras/']]],
 ['minas-corrales-ruta-oro','geo',2,
  ['Minas de Corrales y la Ruta del Oro','Minas de Corrales and the Gold Route','Minas de Corrales e a Rota do Ouro'],
  ['Minas de Corrales','Santa Ernestina','Cuñapirú'],
  [
   ['Llegá a Minas de Corrales y consultá con Posada del Minero la Ruta del Oro y los accesos disponibles. Coordiná la salida guiada, los traslados y cualquier actividad en galerías antes de reservar.','Arrive in Minas de Corrales and ask Posada del Minero about the Gold Route and available access. Arrange the guided outing, transport and any tunnel activity before booking.','Chegue a Minas de Corrales e consulte a Posada del Minero sobre a Rota do Ouro e acessos disponíveis. Combine passeio guiado, transporte e atividades em galerias antes de reservar.'],
   ['Elegí otra propuesta según agenda: historia, vino o interpretación del cielo en el entorno de Cuñapirú. Preguntá qué está habilitado; no cuentes con visitas a canteras si el operador las informa como cerradas.','Choose another scheduled experience: history, wine or stargazing around Cuñapirú. Ask what is operating; do not plan on quarry visits if the operator lists them as closed.','Escolha outra proposta conforme agenda: história, vinho ou interpretação do céu no entorno de Cuñapirú. Pergunte o que está aberto; não conte com visitas a pedreiras que o operador informa como fechadas.'],
  ],[['Posada del Minero · Ruta del Oro','https://delminero.uy/'],['Posada del Minero · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/posada-del-minero/'],['Destino Binacional','https://destinobinacional.com/']]],
 ['pan-azucar-olivos-animas','olive',1,
  ['Pan de Azúcar y Olivos de las Ánimas','Pan de Azúcar and Olivos de las Ánimas','Pan de Azúcar e Olivos de las Ánimas'],
  ['Pan de Azúcar','Olivos de las Ánimas'],
  [
   ['Reservá la visita al olivar para conocer la elaboración de aceite de oliva y consultar la degustación disponible. Confirmá el acceso, las comidas incluidas y las opciones para menores; organizá transporte si la experiencia incluye vino.','Book an olive-grove visit to learn about olive-oil production and ask about the tasting available. Confirm access, included food and options for children; arrange transport if the experience includes wine.','Reserve a visita ao olival para conhecer a produção de azeite e consultar a degustação disponível. Confirme acesso, refeições e opções para crianças; organize transporte se a experiência incluir vinho.'],
  ],[['Olivos de las Ánimas · Turismo Rural y Natural','https://turismoruralynatural.uy/experience/olivos-de-las-animas/']]],
] as const
export function additionalRoutes(locale:string):Ruta[]{
 const i={es:0,en:1,pt:2}[arrivalLocale(locale)]
 return routes.map(([slug,theme,days,title,stops,legs,sources])=>({
  _id:'regional-'+slug,slug:{current:slug},title:title[i],interestLabel:themes[theme][i],
  duration:days===1?['1 día','1 day','1 dia'][i]:['Fin de semana','Weekend','Fim de semana'][i],durationKey:days===1?'1 día':'Fin de semana',stops:[...stops],
  itinerary:legs.map((leg,n)=>({_key:'day-'+(n+1),day:['Día','Day','Dia'][i]+' '+(n+1),content:leg[i]})),
  doLinks:sources.map(([label,url],n)=>({_key:'source-'+n,label,url})),
 }))
}
