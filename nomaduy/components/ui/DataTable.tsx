import type {ReactNode} from 'react'
export default function DataTable({children,label,className=''}:{children:ReactNode;label:string;className?:string}){
 return <div className={'nomad-table '+className} role="region" aria-label={label} tabIndex={0}><table>{children}</table></div>
}
