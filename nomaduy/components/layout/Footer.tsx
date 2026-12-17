import { getLocale } from 'next-intl/server'
import EditorialFooter from './EditorialFooter'
export default async function Footer(){return <EditorialFooter locale={await getLocale()}/>}
