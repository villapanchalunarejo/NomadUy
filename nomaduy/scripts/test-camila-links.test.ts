import test from 'node:test'
import assert from 'node:assert/strict'
import { camilaTextParts, withCamilaGuidanceLinks } from '../lib/camila-links'
import { withCamilaSupportClosing } from '../lib/camila'

test('guidance links have descriptive labels, preserve locale and keep sentence punctuation outside URLs', () => {
  const parts = camilaTextParts('See [Services](/servicios#softlanding), https://www.gub.uy/tramites. Or /comunidad#conocer-gente. Email info@nomad.com.uy.', 'en')
  assert.deepEqual(parts.filter(part => part.href), [
    { text: 'Services', href: 'https://www.nomad.com.uy/en/servicios#softlanding' },
    { text: 'https://www.gub.uy/tramites', href: 'https://www.gub.uy/tramites' },
    { text: '/comunidad#conocer-gente', href: 'https://www.nomad.com.uy/en/comunidad#conocer-gente' },
    { text: 'info@nomad.com.uy', href: 'mailto:info@nomad.com.uy' },
  ])
  assert.ok(parts.map(part => part.text).join('').includes('tramites. Or'))
  assert.equal(camilaTextParts('[Place](https://example.com/place_(Uruguay))', 'es')[0].href, 'https://example.com/place_(Uruguay)')
})
test('untrusted answer text never creates links to scripts, credentials or local URLs', () => {
  const text = '[Unsafe](javascript:alert(1)) [Local](http://127.0.0.1/) [Password](https://user:pass@example.com/) <img src=x onerror=alert(1)>'
  const parts = camilaTextParts(text, 'es')
  assert.equal(parts.some(part => part.href), false)
  assert.equal(parts.map(part => part.text).join(''), text)
})
test('a missing link is filled from known sources before the permanent support closing', () => {
  for (const locale of ['es', 'en', 'pt'] as const) {
    const answer = withCamilaSupportClosing(withCamilaGuidanceLinks('Here is the answer.', [{title:'Services',url:'/servicios#softlanding'},{title:'Unsafe',url:'javascript:alert(1)'}], locale), locale)
    const links = camilaTextParts(answer, locale).filter(part => part.href)
    assert.equal(links[0].href, 'https://www.nomad.com.uy/' + (locale === 'es' ? '' : locale + '/') + 'servicios#softlanding')
    assert.equal(links.at(-1)?.href, 'mailto:info@nomad.com.uy')
    assert.ok(answer.startsWith('Here is the answer.'))
  }
  assert.equal(withCamilaGuidanceLinks('Read [this](https://www.gub.uy/).', [], 'es'), 'Read [this](https://www.gub.uy/).')
  assert.ok(withCamilaGuidanceLinks('Answer.', [], 'pt').includes('https://www.nomad.com.uy/pt/explora'))
})
