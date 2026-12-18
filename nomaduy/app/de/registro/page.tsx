import {accountCopy} from '@/lib/account/copy'
import AccountPage from '@/components/account/Page'
export const dynamic='force-dynamic'
export const metadata={title:accountCopy('de')('signup')+' · NomadUY',robots:{index:false,follow:false}}
export default function Page(){return <AccountPage locale="de" register/>}

