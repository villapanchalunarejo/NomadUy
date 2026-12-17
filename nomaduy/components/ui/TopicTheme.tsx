'use client'
import {usePathname} from 'next/navigation'
import type {ReactNode} from 'react'
import {topicTheme} from '@/lib/topic-theme'
export default function TopicTheme({children}:{children:ReactNode}){
 const pathname=usePathname()
 return <div className="topic-theme" data-topic-theme={topicTheme(pathname ?? '/')}>{children}</div>
}
