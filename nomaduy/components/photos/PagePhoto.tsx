'use client'
import {usePathname} from 'next/navigation'
import {useLocale} from 'next-intl'
import TopicPhoto from './TopicPhoto'
export default function PagePhoto(){
 const path=usePathname().replace(/^\/(es|en|pt|de|zh|ru|uk|sr|fr)(\/|$)/,'/'),locale=useLocale()
 if(path==='/ayuda')return null
 return <TopicPhoto topic={path} locale={locale} variant="header"/>
}
