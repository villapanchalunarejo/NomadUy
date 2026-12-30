import GuideDoodle from '@/components/illustrations/GuideDoodle'
import {isGuideDoodle,isSectionDoodle} from '@/lib/guide-doodles'
import Image from 'next/image'
import {photoForTopic,photoLanguage,storyPhotos} from '@/lib/photo-story'
export default function TopicPhoto({topic,locale,name,variant='inline'}:{topic:string;locale:string;name?:string;variant?:'inline'|'header'|'small'}){
 if(!name&&(isGuideDoodle(topic)||(variant==='header'&&isSectionDoodle(topic))))return <GuideDoodle topic={topic} variant={variant}/>
 const p=name?storyPhotos.find(p=>p.name===name):photoForTopic(topic),i=photoLanguage(locale)
 if(!p)return null
 return <figure className={'journal-photo journal-photo-'+variant} data-photo={p.name}>
  <Image src={'/images/editorial/'+p.name+'.jpg'} alt={p.labels[i]} width={'width' in p?p.width:1200} height={'height' in p?p.height:850} sizes={variant==='small'?'(max-width:700px) 40vw, 220px':'(max-width:700px) 90vw, 50vw'}/>
  <figcaption><strong>{p.labels[i]}</strong><span><a href={'authorUrl' in p ? p.authorUrl : p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> · {["Encuadre adaptado","Display crop","Enquadramento adaptado","Bildausschnitt angepasst","画面经裁切展示","Отображение обрезки","Відображення кадрування","Прикажи усев","Afficher le recadrage"][i]}</span></figcaption>
 </figure>
}
