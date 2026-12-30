const url='https://www.henleyglobal.com/publications/residence-program-index-2026'
const copy:Record<string,[string,string]>={
 es:['Uruguay ocupa el 5.º puesto, compartido con Canadá, con 68 puntos. El índice compara programas de residencia.','Ver índice y metodología'],
 en:['Uruguay ranks joint 5th with Canada, scoring 68 points. The index compares residence programs.','View index and methodology'],
 pt:['O Uruguai ocupa o 5.º lugar, empatado com o Canadá, com 68 pontos. O índice compara programas de residência.','Ver índice e metodologia'],
 de:['Uruguay belegt mit Kanada den gemeinsamen 5. Platz mit 68 Punkten. Der Index vergleicht Aufenthaltsprogramme.','Index und Methodik ansehen'],
 zh:['乌拉圭与加拿大并列第五，得分68分。该指数比较各国的居留项目。','查看指数及评估方法'],
 ru:['Уругвай делит 5-е место с Канадой, набрав 68 баллов. Индекс сравнивает программы получения резидентства.','Индекс и методология'],
 uk:['Уругвай ділить 5-те місце з Канадою, набравши 68 балів. Індекс порівнює програми отримання резидентства.','Індекс і методологія'],
 sr:['Уругвај дели 5. место са Канадом, са 68 поена. Индекс упоређује програме боравка.','Индекс и методологија'],
fr:["L'Uruguay se classe au 5e rang avec le Canada, avec 68 points. L'indice compare les programmes de résidence.","Voir l'index et la méthodologie"]}
export default function HenleyReference({locale}:{locale:string}){
 const t=copy[locale]??copy.en
 return <section className="arrival-card" id="henley-residence-index" data-topic-theme="resources" style={{background:'var(--topic-pastel)',marginBottom:24}} aria-labelledby="henley-title">
  <h2 id="henley-title">Henley Residence Program Index 2026</h2>
  <p>{t[0]}</p>
  <a href={url} target="_blank" rel="noopener noreferrer">{t[1]}</a>
 </section>
}
