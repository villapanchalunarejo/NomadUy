import {topicTheme} from '@/lib/topic-theme'
import {audienceContent,audiencePaths} from '@/lib/audience-content'
import {localizeHref} from '@/lib/locale'
import {linkTarget} from '@/lib/link-target'
export default function AudiencePaths({locale}:{locale:string}) {
 const c=audienceContent[locale as keyof typeof audienceContent]??audienceContent.en
 return <section className="audience-paths" aria-labelledby="audience-heading"><h2 id="audience-heading">{c[0]}</h2><p>{c[1]}</p><div>{audiencePaths.map((path,i)=><a data-topic-theme={topicTheme(path)} key={path} href={localizeHref(path,locale)} {...linkTarget(localizeHref(path,locale))}><h3>{c[2][i]}</h3><p>{c[3][i]}</p></a>)}</div></section>
}
