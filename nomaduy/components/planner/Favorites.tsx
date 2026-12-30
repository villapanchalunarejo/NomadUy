'use client'

import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from 'react'
import {useLocale} from 'next-intl'
import {readItems,type SavedItem} from '@/lib/planner'
const storageKey='nomaduy-favorites-v1'
const accountChange='nomaduy-account-change'
const Context=createContext<{items:SavedItem[];ready:boolean;error:boolean;busy:boolean;toggle:(item:SavedItem)=>void}>({items:[],ready:false,error:false,busy:false,toggle:()=>{}})
export function FavoritesProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<SavedItem[]>([]),[ready,setReady]=useState(false),[error,setError]=useState(false),[busy,setBusy]=useState(false)
 const current=useRef<SavedItem[]>([]),owner=useRef<string|null>(null),generation=useRef(0),pending=useRef(false),alive=useRef(true)
 useEffect(()=>{
  alive.current=true
  async function load(){
   const version=++generation.current;setReady(false);setItems([]);current.current=[]
   try{
    const response=await fetch('/api/account/favorites',{cache:'no-store',credentials:'same-origin'})
    if(!response.ok)throw Error()
    const data=await response.json()
    if(!alive.current||version!==generation.current)return
    owner.current=typeof data.userId==='string'?data.userId:null
    current.current=owner.current?readItems(JSON.stringify(data.favorites)):readItems(localStorage.getItem(storageKey))
    setItems(current.current);setError(false);setReady(true)
   }catch{if(alive.current&&version===generation.current){owner.current=null;setError(true);setReady(false)}}
  }
  function storage(event:StorageEvent){if(event.key===accountChange||event.key===null)void load();else if(event.key===storageKey&&!owner.current){current.current=readItems(event.newValue);setItems(current.current)}}
  void load();window.addEventListener('nomad:account',load);window.addEventListener('focus',load);window.addEventListener('storage',storage)
  return ()=>{alive.current=false;window.removeEventListener('nomad:account',load);window.removeEventListener('focus',load);window.removeEventListener('storage',storage)}
 },[])
 async function toggle(item:SavedItem){
  if(!ready||pending.current)return
  pending.current=true;setBusy(true);setError(false)
  const version=generation.current,userId=owner.current
  try{
   const latest=userId?current.current:readItems(localStorage.getItem(storageKey)),save=!latest.some(row=>row.href===item.href)
   const next=save?[...latest,item].slice(-100):latest.filter(row=>row.href!==item.href)
   if(userId){const response=await fetch('/api/account/favorite',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({expectedUserId:userId,item,save}),credentials:'same-origin'});if(!response.ok)throw Error()}
   else localStorage.setItem(storageKey,JSON.stringify(next))
   if(alive.current&&version===generation.current&&userId===owner.current){current.current=next;setItems(next)}
  }catch{if(alive.current)setError(true)}finally{pending.current=false;if(alive.current)setBusy(false)}
 }
 return <Context.Provider value={{items,ready,error,busy,toggle:item=>void toggle(item)}}>{children}</Context.Provider>
}
export const useFavorites=()=>useContext(Context)
export default function SaveButton({item}:{item:SavedItem}){
 const {items,ready,error,busy,toggle}=useFavorites(),locale=useLocale(),saved=items.some(row=>row.href===item.href)
 const copy:Record<string,string[]>={es:['Guardar','Guardado','No se pudo guardar. Intentá de nuevo.'],en:['Save','Saved','Could not save. Please try again.'],pt:['Salvar','Salvo','Não foi possível salvar. Tente novamente.'],de:['Speichern','Gespeichert','Speichern fehlgeschlagen. Bitte erneut versuchen.'],zh:['收藏','已收藏','无法保存，请重试。'],ru:['Сохранить','Сохранено','Не удалось сохранить. Попробуйте ещё раз.'],uk:['Зберегти','Збережено','Не вдалося зберегти. Спробуйте ще раз.'],sr:['Сачувај','Сачувано','Чување није успело. Покушај поново.'],fr:["Enregistrer","Enregistré","Impossible d'enregistrer. Veuillez réessayer."]}
 const labels=copy[locale]??copy.es
 return <span className="save-control"><button data-button-kind="secondary" type="button" className="save-place" disabled={!ready||busy} aria-pressed={saved} aria-label={labels[saved?1:0]+' '+item.title} onClick={e=>{e.stopPropagation();toggle(item)}}><span aria-hidden="true">{saved?'♥':'♡'}</span> {labels[saved?1:0]}</button>{error&&<small role="status">{labels[2]}</small>}</span>
}
