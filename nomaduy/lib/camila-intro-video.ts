export const uruguayIntroVideo='https://www.youtube.com/watch?v=BFiBOFhf_00'
const invitation:Record<string,string>={
 es:`Para empezar a conocer el país, te recomiendo [Live in Uruguay, de Uruguay XXI](${uruguayIntroVideo}).`,
 en:`To start getting to know the country, take a look at [Live in Uruguay, by Uruguay XXI](${uruguayIntroVideo}).`,
 pt:`Para começar a conhecer o país, recomendo [Live in Uruguay, do Uruguay XXI](${uruguayIntroVideo}).`,
 de:`Um das Land kennenzulernen, empfehle ich dir das Video [Live in Uruguay von Uruguay XXI](${uruguayIntroVideo}).`,
 zh:`想初步了解这个国家，可以先看看 Uruguay XXI 的视频 [Live in Uruguay](${uruguayIntroVideo})。`,
 ru:`Для первого знакомства со страной рекомендую видео [Live in Uruguay от Uruguay XXI](${uruguayIntroVideo}).`,
 uk:`Для першого знайомства з країною раджу відео [Live in Uruguay від Uruguay XXI](${uruguayIntroVideo}).`,
 fr:`Pour commencer à découvrir le pays, je vous recommande la vidéo [Live in Uruguay, par Uruguay XXI](${uruguayIntroVideo}).`,
 sr:`За прво упознавање са земљом препоручујем видео [Live in Uruguay организације Uruguay XXI](${uruguayIntroVideo}).`,
}

/** Only broad introductions get an automatic invitation; specific needs stay focused. */
export function camilaIntroVideo(message:string,history:readonly {role:string;content:string}[],locale:string):string{
 if(history.some(t=>t.role==='assistant'&&t.content.includes('BFiBOFhf_00')))return ''
 const question=message.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
 if(/emergenc|urgenc|911|dolor|pain|bleed|visa|residen|tramite|tax|impuest|banc|bank|invest|invert|saude|salud|health|notfall|schmerz|visum|steuer|gesund|急救|紧急|签证|居留|税|银行|医疗|сроч|экстр|нев[іi]дклад|терм[іi]нов|хитн|виз|в[іi]з|налог|подат|порез|банк|здоров|здрав/.test(question))return ''
 const broad=/(?:conocer|conhecer|descubrir|descobrir|explorar)\s+(?:(?:mas|mais|mejor|melhor|sobre|el|o|a|pais|de|del)\s+)*(?:uruguay|uruguai)|(?:como\s+(?:es|e)|que\s+(?:es|tal)|what.{0,20}like|tell\s+me\s+(?:more\s+)?about|about|get\s+to\s+know|learn\s+about|explore|discover|introduc\w*\s+(?:to)?)\s+(?:el\s+pais\s+de\s+)?uruguay|uruguay.{0,35}(?:kennenlernen|entdecken|wie\s+ist)|(?:kennenlernen|entdecken|wie\s+ist).{0,35}uruguay|(?:了解|认识|認識|介绍|介紹|探索).{0,12}(?:乌拉圭|烏拉圭)|(?:乌拉圭|烏拉圭).{0,12}(?:怎么样|怎麼樣|什么样|介紹|介绍)|(?:познаком|позна[ий]ом|узнать|расскаж|д[іi]знат|розкаж|упозна|сазна|знакомств|знайомств).{0,45}(?:уругва|уругвай)|(?:како|какав).{0,15}уругва/iu.test(question)
 return broad?(invitation[locale]??invitation.en)+'\n\n':''
}
