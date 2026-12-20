import {aboutCopy,founderLinkedIn,founderVentures} from '@/lib/about-nomad'
import HelpForm from '@/app/[locale]/ayuda-personalizada/HelpForm'
import '@/app/[locale]/ayuda-personalizada/help.css'
const biographyReferences=[...founderVentures,{name:'Enseña Uruguay',href:'https://ensenauruguay.org/'}]
const venturePattern=new RegExp('('+biographyReferences.map(v=>v.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g')
function linkedBiography(text:string){
 return text.split(venturePattern).map((part,i)=>{
  const venture=biographyReferences.find(v=>v.name===part)
  return venture?<a key={i} href={venture.href} target="_blank" rel="noopener noreferrer">{part}</a>:part
 })
}
export default function AboutStory({locale}:{locale:string}){
 const t=aboutCopy(locale),i=locale==='pt'?2:locale==='es'?0:1
 return <div className="about-story">
  <section className="about-partners" aria-labelledby="partners-title"><h2 id="partners-title">{t.partners}</h2><p>{t.partnerBody}</p><ul>{t.categories.map(c=><li key={c}>{c}</li>)}</ul></section>
  <section className="about-contact" id="contacto" aria-labelledby="contact-title"><h2 id="contact-title">{t.contact}</h2><p><a href="mailto:info@nomad.com.uy">info@nomad.com.uy</a> · <a href="https://wa.me/59897579380" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>{t.formNote&&<p lang="en">{t.formNote}</p>}<div lang={locale==='pt'?'pt':locale==='es'?'es':'en'}><HelpForm i={i}/></div></section>
  <section className="about-founder" aria-labelledby="juan-title"><p className="account-eyebrow">NOMADUY</p><h2 id="juan-title">Juan Esteban Suárez</h2>{t.bio.map(p=><p key={p}>{linkedBiography(p)}</p>)}<a data-button-kind="secondary" href={founderLinkedIn} target="_blank" rel="noopener noreferrer">LinkedIn · Juan Esteban Suárez</a></section>
 </div>
}
