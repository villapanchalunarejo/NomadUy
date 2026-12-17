import { localizeHref } from '@/lib/locale'
const copy={
 es:{intro:'Información para llegar, instalarte y hacer vida en Uruguay.',guide:'La guía es gratuita. El acompañamiento personalizado se cotiza aparte.',missing:'¿Te falta algún dato?',write:'Escribinos. También podés recomendarnos un lugar o avisarnos si algo cambió.',topics:['Llegar','Vivir','Descubrir','Comunidad','Servicios','Guías'],about:'Sobre NomadUY',help:'Emergencias',recommend:'Recomendar un lugar',team:'Equipo de NomadUY'},
 en:{intro:'Information for arriving, settling in and living in Uruguay.',guide:'The guide is free. Personal support is quoted separately.',missing:'Missing something?',write:'Get in touch. Recommend a place or let us know when something changes.',topics:['Arrive','Live','Discover','Community','Services','Guides'],about:'About NomadUY',help:'Emergencies',recommend:'Recommend a place',team:'The NomadUY team'},
 pt:{intro:'Informações para chegar, se instalar e viver no Uruguai.',guide:'O guia é gratuito. O acompanhamento personalizado tem orçamento separado.',missing:'Sentiu falta de alguma informação?',write:'Escreva para a gente. Indique um lugar ou avise se alguma informação mudou.',topics:['Chegar','Morar','Descobrir','Comunidade','Serviços','Guias'],about:'Sobre o NomadUY',help:'Emergências',recommend:'Indicar um lugar',team:'Equipe NomadUY'},
 de:{intro:'Informationen zum Ankommen, Einleben und Leben in Uruguay.',guide:'Der Ratgeber ist kostenlos. Persönliche Unterstützung wird gesondert angeboten.',missing:'Fehlt eine Information?',write:'Schreib uns. Empfiehl einen Ort oder melde uns, wenn sich etwas geändert hat.',topics:['Ankommen','Wohnen','Entdecken','Gemeinschaft','Leistungen','Themen'],about:'Über NomadUY',help:'Notfälle',recommend:'Einen Ort empfehlen',team:'Das NomadUY-Team'},
 zh:{intro:'为抵达、安家与在乌拉圭生活提供实用信息。',guide:'指南免费。个性化协助另行报价。',missing:'还缺少什么信息？',write:'欢迎联系我们，推荐去处，或告诉我们哪些信息有变化。',topics:['抵达','生活','探索','社区','服务','主题'],about:'关于 NomadUY',help:'紧急情况',recommend:'推荐去处',team:'NomadUY 团队'}
}
export default function EditorialFooter({locale}:{locale:string}){
 const lang=locale in copy?locale as keyof typeof copy:'es',t=copy[lang],url=(path:string)=>localizeHref(path,locale)
 const topics=['/llegada','/vivir','/conocer-uruguay','/comunidad','/servicios','/guias']
 return <footer className="nomad-footer">
  <div className="nf-inner">
   <div className="nf-top">
    <div className="nf-identity"><a className="nf-logo" href={url('/')}>Nomad <span>UY</span></a><p>{t.intro}</p><small>{t.guide}</small></div>
    <div className="nf-contact"><h2>{t.missing}</h2><p>{t.write}</p><div><a href="mailto:info@nomad.com.uy">info@nomad.com.uy</a><a href="https://wa.me/59897579380" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div></div>
   </div>
   <nav className="nf-topics" aria-label={t.about}>{topics.map((path,i)=><a key={path} href={url(path)}>{t.topics[i]}</a>)}</nav>
   <div className="nf-bottom"><span>© {new Date().getFullYear()} · {t.team}</span><div><a href={url('/sobre-nomad')}>{t.about}</a><a href="https://www.instagram.com/nomad_uruguay/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href={url('/ayuda')}>{t.help}</a></div></div>
  </div>
 </footer>
}
