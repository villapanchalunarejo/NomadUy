import type {InternationalLocale} from '@/lib/international/catalog'
import {FavoritesProvider} from '@/components/planner/Favorites'
import TopicTheme from '@/components/ui/TopicTheme'
import {Newsreader,Inter} from 'next/font/google'
import {NextIntlClientProvider} from 'next-intl'
import {setRequestLocale} from 'next-intl/server'
import Analytics from '@/components/analytics/Analytics'
import Camila from '@/components/support/Camila'
import '@/app/globals.css'
import '@/app/styles/international.css'
const newsreader=Newsreader({variable:'--font-newsreader',subsets:['latin'],weight:['400','500','600','700']})
const inter=Inter({variable:'--font-inter',subsets:['latin','cyrillic'],weight:['400','500','600']})
export default function Layout({children,locale}:{children:React.ReactNode;locale:InternationalLocale}){
 setRequestLocale(locale)
 return <html lang={locale} className={`${newsreader.variable} ${inter.variable}`}><body><NextIntlClientProvider locale={locale} messages={{}}><FavoritesProvider><TopicTheme>{children}</TopicTheme></FavoritesProvider><Analytics/><Camila enabled={Boolean(process.env.OPENAI_API_KEY)} locale={locale}/></NextIntlClientProvider></body></html>
}
