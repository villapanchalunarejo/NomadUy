import Page,{internationalMetadata,internationalStaticParams,type InternationalProps} from '@/components/international/Page'
export const generateStaticParams=internationalStaticParams
export async function generateMetadata(props:InternationalProps){return internationalMetadata(props,'zh')}
export default function InternationalRoute({params}:InternationalProps){return <Page locale="zh" params={params}/>}
