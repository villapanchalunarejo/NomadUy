'use client'
import {structureText} from '@/lib/site-structure'
import {StayRecommendations} from './StayPreferences'
import {readStayContext} from '@/lib/account/stay-context'
import {trackNomadEvent} from '@/lib/analytics'
import {useEffect,useState,type FormEvent} from 'react'
import {accountCopy,accountPath,type AccountText} from '@/lib/account/copy'
import {guidePDF,whatsappGroup,recordInput,type AccountLocale,type Profile,type Interest,type MemberRecord} from '@/lib/account/model'
import {readItems,type SavedItem} from '@/lib/planner'
import {offerLabel,type Offer} from '@/lib/account/catalog'
import Journal from './Journal'
import ProfileFields from './ProfileFields'
type Member={id:string;email:string}
type ServiceRequest={id:string;service:string;message:string;status:string;created_at:string}
type State={ready:boolean;user:Member|null;profile?:Profile;favorites:SavedItem[];records:MemberRecord[];requests:ServiceRequest[]}
type Tab='overview'|'profile'|'saved'|'contacts'|'housing'|'links'|'tasks'|'services'|'journal'
const tabs:Tab[]=['overview','profile','saved','links','tasks','services','journal']
const initialProfile=(locale:AccountLocale):Profile=>({first_name:'',last_name:'',phone:'',country:'',city:'',arrival_date:'',language:locale,interests:[],newsletter:false})
const emptyRecord=(kind:MemberRecord['kind']):MemberRecord=>({id:'',kind,data:{title:'',url:'',notes:'',phone:'',email:'',city:'',price:'',date:'',done:false}})
export default function Account({locale,enabled,interests,initialMode='login'}:{locale:AccountLocale;enabled:boolean;interests:Interest[];initialMode?:'login'|'signup'}){
 const t=accountCopy(locale)
 const [state,setState]=useState<State>({ready:enabled,user:null,favorites:[],records:[],requests:[]})
 const [loading,setLoading]=useState(enabled),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('')
 const [mode,setMode]=useState<'login'|'signup'|'recover'>(initialMode),[tab,setTab]=useState<Tab>('overview'),[profile,setProfile]=useState<Profile>(initialProfile(locale))
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[repeat,setRepeat]=useState(''),[currentPassword,setCurrentPassword]=useState(''),[consent,setConsent]=useState(false)
 const [recovery,setRecovery]=useState(false),[record,setRecord]=useState<MemberRecord|null>(null),[service,setService]=useState(''),[message,setMessage]=useState('')
 const [offers,setOffers]=useState<Offer[]|null>(null),[choice,setChoice]=useState('')
 const [revision,setRevision]=useState(0)
 const selected=offers?.find(item=>item.id===choice)
 useEffect(()=>{
  if(tab!=='services'||!state.user)return
  const controller=new AbortController()
  fetch('/api/account/catalog',{cache:'no-store',signal:controller.signal})
   .then(async r=>{if(!r.ok)throw Error();return r.json()})
   .then(data=>{if(!controller.signal.aborted)setOffers(data.offers??[])})
   .catch(()=>{if(!controller.signal.aborted)setOffers([])})
  return ()=>controller.abort()
 },[tab,state.user,revision])
 async function refresh(){
  const response=await fetch('/api/account/me',{cache:'no-store',credentials:'same-origin'})
  if(!response.ok)throw Error('unavailable')
  const next:State=await response.json()
  setState(next);if(next.profile)setProfile(next.profile)
 }
 useEffect(()=>{
  const controller=new AbortController(),translate=accountCopy(locale)
  if(enabled)fetch('/api/account/me',{cache:'no-store',signal:controller.signal}).then(async r=>{if(!r.ok)throw Error();return r.json() as Promise<State>}).then(next=>{setState(next);if(next.profile)setProfile(next.profile)}).catch(e=>{if(e.name!=='AbortError')setError(translate('error'))}).finally(()=>{if(!controller.signal.aborted)setLoading(false)})
  const search=new URLSearchParams(window.location.search)
  const journey=search.get('recorrido')
  if(initialMode==='signup'&&['nomadas-digitales','estadia-temporal','expats-en-uruguay','asignacion-internacional'].includes(journey??''))setProfile(p=>({...p,...readStayContext({stay_stage:journey==='expats-en-uruguay'?'already':'planning',stay_reason:journey==='asignacion-internacional'?'assignment':journey==='nomadas-digitales'?'remote':'personal',stay_duration:journey==='asignacion-internacional'?'1-3-years':''})}))
  if(search.has('password')){setRecovery(true);setTab('profile')}
  if(search.has('authError'))setError(translate('authError'))
  return ()=>controller.abort()
 },[enabled,locale,initialMode]) // Locale changes remount the page; never retain another member's draft.
 async function post(action:string,payload:Record<string,unknown>={}){
  const response=await fetch('/api/account/'+action,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({...payload,locale,...(state.user?{expectedUserId:state.user.id}:{})})})
  const result=await response.json()
  if(!response.ok){if(['auth','auth_changed'].includes(result.error)){setState({ready:enabled,user:null,records:[],favorites:[],requests:[]});setProfile(initialProfile(locale));setRecord(null);setChoice('');setService('');setMessage('');setTab('overview')}
   if(result.error==='catalog_changed'){setChoice('');setOffers(null);setRevision(n=>n+1)}
   throw Error(result.error)}
  if(['login','logout','signup'].includes(action)){window.dispatchEvent(new window.Event('nomad:account'));try{localStorage.setItem('nomaduy-account-change',String(Date.now()))}catch{/* Notifications still reach this tab. */}}
  return result as {ok:boolean;confirmation?:boolean;notificationSent?:boolean;id?:string}
 }
 async function run(work:()=>Promise<void>){
  if(busy)return
  setBusy(true);setError('');setNotice('')
  try{await work()}catch(e){const code=e instanceof Error?e.message:'';setError(t(code==='catalog_changed'?'catalogChanged':code==='rate'?'rate':code==='login'?'loginError':code==='not_ready'?'unavailable':'error'))}finally{setBusy(false)}
 }
 const submitAuth=(e:FormEvent)=>{e.preventDefault();void run(async()=>{
  if(mode==='signup'&&password!==repeat){setError(t('mismatch'));return}
  const result=await post(mode,{email,password,profile,consent})
  if(mode==='signup')trackNomadEvent(result.confirmation?'signup_submitted':'sign_up',{method:'email',form_id:'account'})
  setPassword('');setRepeat('')
  if(mode==='recover')setNotice(t('resetSent'))
  else if(mode==='signup'&&result.confirmation)setNotice(t('confirm'))
  else {await refresh();window.history.replaceState(null,'',accountPath(locale));window.dispatchEvent(new Event('nomad-account-change'))}
 })}
 const shortcuts=<div className="account-actions"><a data-button-kind="secondary" data-account-action="whatsapp" href={whatsappGroup} target="_blank" rel="noopener noreferrer">{t('whatsapp')}</a><a data-button-kind="secondary" data-account-action="pdf" href={guidePDF(locale)} download>{t('pdf')}{(['de','zh','ru','uk','sr'].includes(locale))&&<small> ({t('pdfEnglish')})</small>}</a></div>
 if(loading)return <p role="status" className="account-status">{t('loading')}</p>
 return <div className="account-app" aria-busy={busy}>
 {!enabled&&<p className="account-status" role="status">{t('unavailable')}</p>}
 {error&&<p className="account-error" role="alert">{error}</p>}
 {notice&&<p className="account-status" role="status">{notice}</p>}
 {!state.user?<div className="account-auth-layout"><section className="account-sheet"><nav className="account-actions" aria-label={t('title')}>{(['signup','login','recover'] as const).map(key=><button key={key} type="button" data-button-kind="secondary" aria-pressed={mode===key} onClick={()=>{setMode(key);setNotice('');setError('');setPassword('');setRepeat('')}}>{t(key)}</button>)}</nav>
 <h2>{t(mode)}</h2><form onSubmit={submitAuth}><fieldset disabled={!enabled||busy} className="account-form-fields">
 <label>{t('email')}<input type="email" name="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></label>
 {mode!=='recover'&&<label>{t('password')}<input type="password" name="password" autoComplete={mode==='signup'?'new-password':'current-password'} minLength={mode==='signup'?12:undefined} maxLength={128} required value={password} onChange={e=>setPassword(e.target.value)}/>{mode==='signup'&&<small>{t('passwordHelp')}</small>}</label>}
 {mode==='signup'&&<><label>{t('repeatPassword')}<input type="password" name="password_confirmation" autoComplete="new-password" required minLength={12} maxLength={128} value={repeat} onChange={e=>setRepeat(e.target.value)}/></label><ProfileFields locale={locale} profile={profile} onChange={setProfile} interests={interests}/><label className="account-check"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/>{t('consent')}</label></>}
 <button data-button-kind="primary" type="submit">{t(mode)}</button></fieldset></form></section>
 <aside className="account-sheet account-welcome"><p className="account-eyebrow">NOMADUY</p><h2>{t('title')}</h2><p>{t('privateHelp')}</p><ul>{['profile','saved','contacts','housing','tasks','services','journal'].map(key=><li key={key}>{t(key as AccountText)}</li>)}</ul>{shortcuts}</aside></div>
 :<><div className="account-member-heading"><h2>{profile.first_name} · {t('title')}</h2><button type="button" data-button-kind="secondary" disabled={busy} onClick={()=>void run(async()=>{await post('logout');setState({ready:enabled,user:null,records:[],favorites:[],requests:[]});setProfile(initialProfile(locale));setRecord(null);setEmail('');setPassword('');setRepeat('');setCurrentPassword('');setChoice('');setService('');setMessage('');setNotice('');window.dispatchEvent(new Event('nomad-account-change'))})}>{t('logout')}</button></div>
 <nav className="account-tabs" aria-label={t('title')}>{tabs.map(key=><button key={key} type="button" data-button-kind="secondary" data-account-tab={key} aria-pressed={tab===key} onClick={()=>{setTab(key);setRecord(null);setNotice('');setError('')}}>{t(key)}</button>)}</nav>
 <section className="account-sheet" data-account-panel={tab}><h2>{t(tab)}</h2>
 {tab==='overview'&&<><p>{t('privateHelp')}</p><div className="account-next" data-topic-theme="arrival"><h3>{structureText('next',locale)}</h3>{state.records.filter(r=>r.kind==='task'&&!r.data.done).length?<ul>{state.records.filter(r=>r.kind==='task'&&!r.data.done).sort((a,b)=>(a.data.date||'9999').localeCompare(b.data.date||'9999')).slice(0,3).map(r=><li key={r.id}><button type="button" onClick={()=>setTab('tasks')}>{r.data.title}{r.data.date&&<time dateTime={r.data.date}>{r.data.date}</time>}</button></li>)}</ul>:<p>{structureText('noTasks',locale)}</p>}<button data-button-kind="secondary" type="button" onClick={()=>setTab('tasks')}>{t('tasks')}</button></div><StayRecommendations profile={profile} locale={locale}/><div className="account-summary">{(['saved','links','services','journal'] as const).map(key=><button key={key} type="button" className="account-summary-item" data-account-tab={key} onClick={()=>setTab(key)}><strong>{key==='saved'?state.favorites.length:key==='services'?state.requests.length:state.records.filter(r=>key==='journal'?!!r.data.journalType:!r.data.journalType&&['contact','housing','commerce','link'].includes(r.kind)).length}</strong><span>{t(key)}</span></button>)}</div>{shortcuts}</>}
 {tab==='profile'&&<><p>{state.user.email}</p><form onSubmit={e=>{e.preventDefault();void run(async()=>{await post('profile',{profile});await refresh();setNotice(t('success'))})}}><fieldset disabled={busy} className="account-form-fields"><ProfileFields locale={locale} profile={profile} onChange={setProfile} interests={interests}/><button data-button-kind="primary" type="submit">{t('save')}</button></fieldset></form>
 <form className="account-password" onSubmit={e=>{e.preventDefault();void run(async()=>{if(password!==repeat){setError(t('mismatch'));return}await post('password',{password,...(!recovery?{current_password:currentPassword}:{})});setPassword('');setRepeat('');setCurrentPassword('');setRecovery(false);window.history.replaceState(null,'',accountPath(locale));setNotice(t('success'))})}}><h3>{t('changePassword')}</h3><fieldset disabled={busy} className="account-form-fields">
 {!recovery&&<label>{t('currentPassword')}<input autoComplete="current-password" type="password" required maxLength={128} value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)}/></label>}
 <label>{t('newPassword')}<input autoComplete="new-password" type="password" required minLength={12} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/><small>{t('passwordHelp')}</small></label><label>{t('repeatPassword')}<input autoComplete="new-password" type="password" required minLength={12} maxLength={128} value={repeat} onChange={e=>setRepeat(e.target.value)}/></label><button data-button-kind="primary">{t('changePassword')}</button></fieldset></form></>}
 {tab==='saved'&&<><p>{t('savedHelp')}</p><div className="account-actions"><a data-button-kind="secondary" href={accountPath(locale,'/buscar')} target="_blank" rel="noopener noreferrer">{t('search')}</a><button data-button-kind="secondary" disabled={busy} onClick={()=>void run(async()=>{const items=readItems(localStorage.getItem('nomaduy-favorites-v1'));if(items.length){await post('favorite',{items,save:true});await refresh();window.dispatchEvent(new Event('nomad-account-change'));setNotice(t('success'))}else setNotice(t('empty'))})}>{t('import')}</button></div>
 {state.favorites.length===0&&<p>{t('empty')}</p>}<ul className="account-records">{state.favorites.map(item=><li key={item.href}><h3><a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}</a></h3><button data-button-kind="secondary" data-account-action="remove" disabled={busy} onClick={()=>void run(async()=>{await post('favorite',{item,save:false});await refresh();window.dispatchEvent(new Event('nomad-account-change'))})}>{t('remove')}</button></li>)}</ul></>}
 {(['contacts','housing','links','tasks'] as Tab[]).includes(tab)&&<><button data-button-kind="secondary" type="button" disabled={busy} onClick={()=>setRecord({...emptyRecord(tab==='contacts'?'contact':tab==='housing'?'housing':tab==='tasks'?'task':'link'),id:crypto.randomUUID()})}>{t('add')}</button>
 {record&&<form className="account-record-form" onSubmit={e=>{e.preventDefault();void run(async()=>{if(!recordInput(record)){setError(t('error'));return}await post('record',{record});setRecord(null);await refresh();setNotice(t('success'))})}}><fieldset disabled={busy} className="account-form-fields"><div className="account-fields">
 {tab==='links'&&<label>{t('links')}<select value={record.kind} onChange={e=>setRecord({...record,kind:e.target.value as MemberRecord['kind']})}>{(['link','commerce','contact','housing'] as const).map(k=><option key={k} value={k}>{t(k==='contact'?'contacts':k==='housing'?'housing':k==='commerce'?'commerce':'url')}</option>)}</select></label>}
 {(['title',...(record.kind!=='task'?['url']:[]),...(['contact','housing','commerce'].includes(record.kind)?['city']:[]),...(record.kind==='contact'?['phone','email']:[]),...(record.kind==='housing'?['price']:[]),...(record.kind==='task'?['date']:[])] as Array<keyof MemberRecord['data']>).map(key=><label key={key}>{key==='title'?t('itemTitle'):t(key as AccountText)}<input type={key==='url'?'url':key==='email'?'email':key==='date'?'date':'text'} required={key==='title'} maxLength={key==='url'?2000:key==='title'?200:key==='email'?254:100} value={String(record.data[key])} onChange={e=>setRecord({...record,data:{...record.data,[key]:e.target.value}})}/></label>)}</div>
 <label>{t('notes')}<textarea maxLength={4000} value={record.data.notes} onChange={e=>setRecord({...record,data:{...record.data,notes:e.target.value}})}/></label><div className="account-actions"><button data-button-kind="primary">{t('save')}</button><button data-button-kind="secondary" type="button" onClick={()=>setRecord(null)}>{t('cancel')}</button></div></fieldset></form>}
 <ul className="account-records">{state.records.filter(r=>!r.data.journalType).filter(r=>tab==='contacts'?r.kind==='contact':tab==='housing'?r.kind==='housing':tab==='tasks'?['task','event','note'].includes(r.kind):['link','commerce','contact','housing'].includes(r.kind)).map(item=><li key={item.id}><div><h3>{item.data.title}</h3>{item.data.url&&<a href={item.data.url} target="_blank" rel="noopener noreferrer">{t('open')}</a>}<p>{[item.data.city,item.data.price,item.data.phone,item.data.email,item.data.date].filter(Boolean).join(' · ')}</p>{item.data.notes&&<p className="account-notes">{item.data.notes}</p>}</div>
 <div className="account-actions">{item.kind==='task'&&<label className="account-check"><input type="checkbox" disabled={busy} checked={item.data.done} onChange={e=>void run(async()=>{await post('record',{record:{...item,data:{...item.data,done:e.target.checked}}});await refresh()})}/>{t('done')}</label>}<button data-button-kind="secondary" disabled={busy} onClick={()=>setRecord(item)}>{t('edit')}</button><button data-button-kind="secondary" data-account-action="remove" disabled={busy} onClick={()=>void run(async()=>{await post('record',{id:item.id,remove:true});await refresh()})}>{t('remove')}</button></div></li>)}</ul></>}
 {tab==='journal'&&<Journal locale={locale} records={state.records} busy={busy} save={async record=>{await post('record',{record});await refresh()}} remove={id=>run(async()=>{await post('record',{id,remove:true});await refresh()})}/>}
 {tab==='services'&&<><p>{t('serviceHelp')}</p>{offers?.length===0&&<p className="account-status">{t('catalogPending')}</p>}<form onSubmit={e=>{e.preventDefault();void run(async()=>{const result=await post('request',selected?{offer:selected,message}:{service,message});trackNomadEvent('generate_lead',{form_id:'member_service_request'});setChoice('');setService('');setMessage('');await refresh();setNotice(t(result.notificationSent?'sent':'mailPending')+(result.id?' #'+result.id:''))})}}><fieldset disabled={busy} className="account-form-fields"><label>{t('service')}<select value={choice} onChange={e=>setChoice(e.target.value)}>
 <option value="">{t('customQuote')}</option>
 {offers?.map(item=><option key={item.id} value={item.id}>{offerLabel(item,t('quote'))}</option>)}
 </select></label>
 {selected?<p className="account-status">{offerLabel(selected,t('quote'))}</p>:<label>{t('customQuote')}<input required maxLength={165} value={service} onChange={e=>setService(e.target.value)}/></label>}<label>{t('message')}<textarea required maxLength={4000} value={message} onChange={e=>setMessage(e.target.value)}/></label><button data-button-kind="primary">{t('request')}</button></fieldset></form><h3>{t('requests')}</h3><ul className="account-records">{state.requests.map(item=><li key={item.id}><div><h3>{item.service}</h3><p className="account-notes">{item.message}</p><small>{new Date(item.created_at).toLocaleDateString(locale)} · #{item.id}</small></div><span className="account-request-status">{t((['new','contacted','quoted','accepted','in_progress','completed','cancelled'].includes(item.status)?item.status:'new') as AccountText)}</span></li>)}</ul>{!state.requests.length&&<p>{t('empty')}</p>}</>}
 </section></>}
 </div>
}

