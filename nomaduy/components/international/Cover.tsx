import Image from 'next/image'
import photos from '@/lib/editorial-photos.json'
export default function Cover({locale}:{locale:'de'|'zh'}) {
 const de=locale==='de',photo=photos.find(p=>p.name==='montevideo')!
 return <section className="welcome-uy roam-welcome intl-roam-welcome"><div className="roam-cover">
  <div className="hero-media" aria-hidden="true"><Image src="/images/editorial/montevideo.jpg" alt="" fill priority sizes="100vw"/></div>
  <div className="welcome-inner"><span className="welcome-kicker">URUGUAY · NOMADUY</span>
   <h1>{de?'Uruguay.':'乌拉圭，'}<br/><em>{de?'Dein neues Zuhause.':'你的新家。'}</em></h1>
   <p>{de?'Dein kostenloser Wegweiser zum Ankommen, Leben und Entdecken in Uruguay.':'免费实用指南，帮助你抵达、安家并探索乌拉圭。'}</p>
   <div className="roam-actions"><a href={'/'+locale+'/llegada'}>{de?'Ankunft planen':'规划抵达'} →</a><a href={'/'+locale+'/conocer-uruguay'}>{de?'Uruguay entdecken':'探索乌拉圭'} →</a></div>
  </div>
  <a className="roam-photo-credit" href={photo.source} target="_blank" rel="noopener noreferrer">Pocitos, Montevideo · {photo.author} · {photo.license}</a>
 </div></section>
}
