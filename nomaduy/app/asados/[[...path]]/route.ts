import {serveAsados} from '@/lib/asados-proxy'
export const runtime='nodejs'
export const dynamic='force-dynamic'
export const maxDuration=90
const handle=(request:Request)=>serveAsados(request)
export const GET=handle
export const POST=handle
export const HEAD=handle
