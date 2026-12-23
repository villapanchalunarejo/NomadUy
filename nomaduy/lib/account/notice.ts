import 'server-only'
import {createHash} from 'node:crypto'
import {resend} from '@/lib/resend'
import {enqueue} from '@/lib/intake'
import type {Profile} from './model'
export async function accountNotice(id:string,email:string,profile:Profile,service='Registro en Mi Uruguay',extra=''){
 const name=profile.first_name+' '+profile.last_name
 const text=['NomadUY · '+service,'Nombre: '+name,'Email: '+email,'WhatsApp: '+profile.phone,'País: '+profile.country,'Ciudad: '+profile.city,'Llegada: '+profile.arrival_date,'Idioma: '+profile.language,'Etapa: '+(profile.stay_stage??''),'Duración prevista: '+(profile.stay_duration??''),'Motivo de estadía: '+(profile.stay_reason??''),'Intereses: '+profile.interests.join(', '),'Novedades: '+(profile.newsletter?'Sí':'No'),extra].filter(Boolean).join('\n')
 const key=createHash('sha256').update('nomad-member-notice:'+id).digest('hex')
 const results=await Promise.allSettled([
  enqueue(key,{name,email,phone:profile.phone,country:profile.country,services:service,text}),
  resend.emails.send({from:'NomadUY <info@nomad.com.uy>',to:'info@nomad.com.uy',replyTo:email,subject:'NomadUY · '+service,text},{idempotencyKey:'nomad-member-'+key}),
 ])
 const delivered=results[1].status==='fulfilled'&&!results[1].value.error
 if(results[0].status==='rejected')console.error('NomadUY member intake copy failed.')
 if(!delivered)console.error('NomadUY member email failed; delivery is not confirmed.')
 return delivered
}
