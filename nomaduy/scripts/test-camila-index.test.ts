import { test } from 'node:test'
import assert from 'node:assert/strict'
import { knowledgeChunks, pageKnowledge, rankKnowledge } from '../lib/camila-index'
import { camilaTextParts } from '../lib/camila-links'

test('long articles retain content beyond the old truncation limit', () => {
  const items = knowledgeChunks({ href: '/recursos', title: 'Resources', summary: 'General information. '.repeat(1800) + 'Rare ceramics workshop in Rivera.', kind: 'Guide' })
  assert.ok(rankKnowledge(items, 'ceramics Rivera').some(item => item.summary.includes('Rare ceramics workshop')))
})
test('public page sections and provider links are indexed without scripts or forms', () => {
  const items = pageKnowledge('<html><body><nav>navigation secret</nav><main><h1>Arrival</h1><script>script secret</script><form>form secret</form><h2 id="coworks">Coworking</h2><p>Shared desks in Salto.</p><a href="https://example.com/?a=1&amp;b=2">Provider</a></main></body></html>', '/llegada')
  assert.ok(items.some(item => item.href === '/llegada#coworks' && item.summary.includes('Salto')))
  assert.ok(items.some(item => item.href === 'https://example.com/?a=1&b=2'))
  assert.ok(items.every(item => !/secret/.test(item.summary)))
})
test('question filler does not outrank an exact cowork directory', () => {
  const items = [{ href: '/recursos#coworks', title: 'Coworks', summary: 'Shared offices', kind: 'Directory' }, { href: '/uruguay/estadia-temporal', title: 'Temporary stay', summary: 'Where can I find what is there in Uruguay?', kind: 'Guide' }]
  assert.equal(rankKnowledge(items, 'Where can I find coworking in Uruguay?')[0].href, '/recursos#coworks')
})
test('parenthesized Markdown citations keep outer punctuation out of URLs', () => {
  const parts = camilaTextParts('([Nomad](https://www.nomad.com.uy/guias))', 'en')
  assert.equal(parts.find(part => part.href)?.href, 'https://www.nomad.com.uy/en/guias')
  assert.equal(parts.map(part => part.text).join(''), '(Nomad)')
})
