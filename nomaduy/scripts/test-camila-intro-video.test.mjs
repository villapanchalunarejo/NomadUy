import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import ts from 'typescript'
const source=ts.transpileModule(readFileSync(new URL('../lib/camila-intro-video.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText
const {camilaIntroVideo,uruguayIntroVideo}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))
test('country introductions open with the verified video in all eight languages',()=>{
 const questions={es:'Quiero conocer Uruguay',en:'Tell me more about Uruguay',pt:'Quero conhecer o Uruguai',de:'Ich möchte Uruguay kennenlernen',zh:'我想了解乌拉圭',ru:'Хочу познакомиться с Уругваем',uk:'Хочу познайомитися з Уругваєм',sr:'Желим да упознам Уругвај'}
 for(const [locale,message]of Object.entries(questions)){const invitation=camilaIntroVideo(message,[],locale);assert.ok(invitation.includes(uruguayIntroVideo),locale);assert.ok(invitation.endsWith('\n\n'));assert.ok(invitation.includes('Uruguay XXI'))}
})
test('an introduction already offered is not repeated',()=>{
 assert.equal(camilaIntroVideo('Quiero conocer Uruguay',[{role:'assistant',content:'Mirá [Live in Uruguay]('+uruguayIntroVideo+')'}],'es'),'')
})
test('specific needs and urgent questions do not get the automatic video introduction',()=>{
 for(const message of ['¿Cómo pido la residencia?','¿Dónde hay un cowork en Montevideo?','Quiero conocer Uruguay pero tengo una emergencia','Tell me about Uruguay visa requirements','Quero conhecer o Uruguai e preciso de ajuda de saúde','我想了解乌拉圭的签证要求','Хочу познакомиться с Уругваем, но нужна экстренная помощь'])assert.equal(camilaIntroVideo(message,[],'es'),'')
})
