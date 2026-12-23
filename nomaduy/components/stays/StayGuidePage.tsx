import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import TopicPhoto from '@/components/photos/TopicPhoto'
import Content,{StayGuideSchema} from './StayGuideContent'
import {stayLanguage,stayPath,type StayGuide} from '@/lib/stay-guides'
export default function StayGuidePage({guide,locale}:{guide:StayGuide;locale:string}){
 const l=stayLanguage(locale)
 return <><StayGuideSchema guide={guide} locale={l}/><Nav/><header className="page-header page-header-blue" data-topic-theme={guide.theme}><div className="page-header-inner"><h1>{guide.title[l]}</h1><p>{guide.intro[l]}</p><TopicPhoto topic={stayPath(guide.slug)} locale={l} variant="header"/></div></header><main className="main-wrap arrival-wrap"><Content guide={guide} locale={l}/></main><Footer/></>
}
