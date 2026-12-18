'use client'
import {useState} from 'react'
import {accountCopy} from '@/lib/account/copy'
import {recordInput,type MemberRecord,type AccountLocale} from '@/lib/account/model'
const words={
 place:['Lugar visitado','Visited place','Lugar visitado','Besuchter Ort','去过的地点','Посещённое место','Відвідане місце','Посећено место'],
 activity:['Actividad realizada','Activity completed','Atividade realizada','Erlebnis','参加的活动','Занятие','Заняття','Активност'],
 service:['Servicio utilizado','Service used','Serviço utilizado','Genutzter Service','使用的服务','Использованная услуга','Використана послуга','Коришћена услуга'],
 address:['Dirección','Address','Endereço','Adresse','地址','Адрес','Адреса','Адреса'],
 map:['Marcá en el mapa dónde estuviste. El punto se guarda con la entrada.','Mark where you went. The pin is saved with your entry.','Marque onde esteve. O ponto é salvo com o registro.','Markiere den Ort auf der Karte.','在地图上标记地点。','Отметьте место на карте.','Позначте місце на карті.','Означите место на мапи.'],
 privacy:['Solo vos podés ver tu bitácora.','Only you can see your journal.','Só você pode ver sua jornada.','Nur du siehst dein Tagebuch.','只有你能查看日志。','Дневник виден только вам.','Щоденник бачите лише ви.','Само ви видите свој дневник.'],
 pin:['Ubicación seleccionada','Selected location','Local selecionado','Ausgewählter Ort','已选位置','Выбранное место','Вибране місце','Изабрана локација'],
} as const
const size=16384,origin={x:5400,y:9500},width=520,height=640
const project=(lat:number,lon:number)=>({x:(lon+180)/360*size,y:(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*size})
const inverse=(x:number,y:number)=>({longitude:x/size*360-180,latitude:Math.atan(Math.sinh(Math.PI*(1-2*y/size)))*180/Math.PI})
export default function Journal({locale,records,busy,save,remove}:{locale:AccountLocale;records:MemberRecord[];busy:boolean;save:(r:MemberRecord)=>Promise<void>;remove:(id:string)=>Promise<void>}){
 const t=accountCopy(locale),index=['es','en','pt','de','zh','ru','uk','sr'].indexOf(locale),w=(k:keyof typeof words)=>words[k][index]
 const [draft,setDraft]=useState<MemberRecord|null>(null),[invalid,setInvalid]=useState(false),[saving,setSaving]=useState(false)
 const entries=records.filter(r=>r.data.journalType).sort((a,b)=>b.data.date.localeCompare(a.data.date))
 const start=()=>{setInvalid(false);setDraft({id:crypto.randomUUID(),kind:'note',data:{title:'',url:'',notes:'',phone:'',email:'',city:'',price:'',date:new Date().toLocaleDateString('en-CA'),done:true,journalType:'place',address:'',instagram:''}})}
 const patch=(data:Partial<MemberRecord['data']>)=>draft&&setDraft({...draft,data:{...draft.data,...data}})
 const pins=[...entries.filter(r=>r.id!==draft?.id),...(draft?[draft]:[])].filter(r=>r.data.latitude!==undefined&&r.data.longitude!==undefined)
 return <div className="member-journal"><p>{w('privacy')}</p><button type="button" data-button-kind="primary" disabled={busy} onClick={start}>{t('add')}</button><p>{w('map')}</p>
 <div className={'journal-map'+(draft?' is-picking':'')}>
 <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={t('journal')} onClick={e=>{if(!draft)return;const rect=e.currentTarget.getBoundingClientRect();patch(inverse(origin.x+(e.clientX-rect.left)/rect.width*width,origin.y+(e.clientY-rect.top)/rect.height*height))}}>
 <rect width={width} height={height} fill="#dcebe7"/>
 {Array.from({length:12},(_,i)=>{const x=21+i%3,y=37+Math.floor(i/3);return <image key={i} href={`https://tile.openstreetmap.org/6/${x}/${y}.png`} x={x*256-origin.x} y={y*256-origin.y} width="256" height="256"/>})}
 {pins.map(r=>{const point=project(r.data.latitude!,r.data.longitude!);return <g key={r.id} transform={`translate(${point.x-origin.x},${point.y-origin.y})`}><circle r="9" fill={r.id===draft?.id?'#f6d86c':'#24459d'} stroke="white" strokeWidth="3"/><title>{r.data.title+' · '+r.data.date}</title></g>})}
 </svg><a className="journal-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap</a></div>
 {draft&&<form className="account-record-form" onSubmit={async e=>{e.preventDefault();if(!recordInput(draft)){setInvalid(true);return}if(saving)return;setSaving(true);try{await save(draft);setDraft(null)}catch{setInvalid(true)}finally{setSaving(false)}}}><fieldset disabled={busy||saving} className="account-form-fields">
 <label>{t('journal')}<select value={draft.data.journalType} onChange={e=>patch({journalType:e.target.value as 'place'|'activity'|'service'})}>{(['place','activity','service'] as const).map(k=><option key={k} value={k}>{w(k)}</option>)}</select></label>
 <label>{t('itemTitle')}<input required maxLength={200} value={draft.data.title} onChange={e=>patch({title:e.target.value})}/></label>
 <div className="account-fields"><label>{t('date').replace(/\s*\(.*\)/,'')}<input required type="date" value={draft.data.date} onChange={e=>patch({date:e.target.value})}/></label><label>{t('city')}<input maxLength={100} value={draft.data.city} onChange={e=>patch({city:e.target.value})}/></label><label>{w('address')}<input maxLength={300} value={draft.data.address??''} onChange={e=>patch({address:e.target.value})}/></label><label>{t('phone')}<input type="tel" maxLength={40} value={draft.data.phone} onChange={e=>patch({phone:e.target.value})}/></label><label>Instagram URL<input type="url" maxLength={2000} placeholder="https://www.instagram.com/…" value={draft.data.instagram??''} onChange={e=>patch({instagram:e.target.value})}/></label><label>{t('url')}<input type="url" maxLength={2000} value={draft.data.url} onChange={e=>patch({url:e.target.value})}/></label></div>
 <div className="account-fields"><label>Latitud / Latitude<input required={draft.data.journalType==='place'} type="number" step="any" min={-90} max={90} value={draft.data.latitude??''} onChange={e=>patch({latitude:e.target.value===''?undefined:Number(e.target.value)})}/></label><label>Longitud / Longitude<input required={draft.data.journalType==='place'} type="number" step="any" min={-180} max={180} value={draft.data.longitude??''} onChange={e=>patch({longitude:e.target.value===''?undefined:Number(e.target.value)})}/></label></div>
 <label>{t('notes')}<textarea maxLength={4000} value={draft.data.notes} onChange={e=>patch({notes:e.target.value})}/></label>{invalid&&<p role="alert">{t('error')}</p>}<div className="account-actions"><button data-button-kind="primary">{t('save')}</button><button type="button" data-button-kind="secondary" onClick={()=>setDraft(null)}>{t('cancel')}</button></div></fieldset></form>}
 <ul className="account-records">{entries.map(r=><li key={r.id}><div><small>{w(r.data.journalType!)} · {r.data.date}</small><h3>{r.data.title}</h3><p>{[r.data.city,r.data.address,r.data.phone].filter(Boolean).join(' · ')}</p>{r.data.notes&&<p className="account-notes">{r.data.notes}</p>}<div className="account-actions">{r.data.instagram&&<a href={r.data.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}{r.data.url&&<a href={r.data.url} target="_blank" rel="noopener noreferrer">{t('open')}</a>}{r.data.latitude!==undefined&&r.data.longitude!==undefined&&<a href={`https://www.openstreetmap.org/?mlat=${r.data.latitude}&mlon=${r.data.longitude}#map=15/${r.data.latitude}/${r.data.longitude}`} target="_blank" rel="noopener noreferrer">{w('pin')}</a>}</div></div><div className="account-actions"><button type="button" data-button-kind="secondary" disabled={busy} onClick={()=>{setDraft(r);setInvalid(false)}}>{t('edit')}</button><button type="button" data-button-kind="secondary" data-account-action="remove" disabled={busy} onClick={()=>void remove(r.id)}>{t('remove')}</button></div></li>)}</ul>{!entries.length&&<p>{t('empty')}</p>}
 </div>
}
