import { normalizeSearch, type SearchItem } from '@/lib/planner'

const stopWords = new Set(
  'a al con de del el en la las los por para un una unos the with for to in of i want have arrived me my com do da das e o os as um uma eu cheguei llegue quiero'.split(
    ' ',
  ),
)
const concepts = [
  ['colegio', 'colegios', 'escuela', 'escuelas', 'school', 'schools', 'escola', 'escolas', 'liceo'],
  ['universidad', 'facultad', 'universidade', 'university', 'universidades'],
  ['empleo', 'trabajo', 'trabajar', 'emprego', 'job', 'jobs', 'vagas', 'vacantes'],
  ['gratis', 'gratuita', 'gratuito', 'free'],
  ['visita', 'tour', 'visit', 'explorar', 'exploratoria'],
  ['residencia', 'residency', 'radicacion', 'radicarse'],
  ['mudanza', 'mudarse', 'relocation', 'mudanca', 'moving'],
  ['llamada', 'call', 'ligacao', 'conversa', 'videollamada'],
  ['emergencias', 'emergencia', 'emergency', 'emergencies'],

  [
    'alquiler',
    'alquilar',
    'aluguel',
    'alugar',
    'rental',
    'rent',
    'housing',
    'apartamento',
    'amueblado',
    'mobiliado',
  ],
  ['perro', 'mascota', 'mascotas', 'gato', 'pet', 'pets', 'dog', 'cachorro', 'animais'],
  ['auto', 'carro', 'car', 'bus', 'omnibus', 'onibus', 'transporte', 'transport'],
  ['gente', 'personas', 'pessoas', 'amigos', 'friends', 'people', 'meet', 'conocer', 'conhecer'],
  ['trabajar', 'trabalho', 'work', 'cowork', 'coworking'],
  ['chip', 'esim', 'sim', 'internet'],
  ['caminar', 'senderos', 'senderismo', 'trekking', 'hiking', 'trilhas'],
  ['dinero', 'cambio', 'cajero', 'money', 'atm', 'cash', 'dinheiro', 'cambio'],
]
export function searchTokens(text:string):string[]{
 const normalized=normalizeSearch(text)
 if (/\p{Script=Han}/u.test(normalized)) return [...new Intl.Segmenter('zh',{granularity:'word'}).segment(normalized)].filter(s=>s.isWordLike).map(s=>s.segment)
 return normalized.split(/[^\p{L}\p{N}]+/u).filter(Boolean)
}
export function searchScore(item: SearchItem, query: string) {
  const tokens = searchTokens(query)
  const terms = [...new Set(tokens.filter((w) => (w.length > 1 || w === '2') && !stopWords.has(w)))]
  if (!terms.length) return 0
  const title = normalizeSearch(item.title)
  const text = normalizeSearch([item.title, item.summary, item.keywords, item.kind].join(' '))
  const words = new Set(searchTokens(text))
  const heading = new Set(searchTokens(title))
  let exact = 0
  const score = terms.reduce((sum, term) => {
    const variants = [term]
    if (term.length > 4 && term.endsWith('ies')) variants.push(term.slice(0, -3) + 'y')
    if (term.length > 4 && term.endsWith('s')) variants.push(term.slice(0, -1))
    if (term.length > 5 && term.endsWith('es')) variants.push(term.slice(0, -2))
    if (variants.some((v) => heading.has(v))) {
      exact++
      return sum + 10
    }
    if (variants.some((v) => words.has(v))) {
      exact++
      return sum + 6
    }
    if (term.length > 2 && !/^\d+$/.test(term)) {
      if (variants.some((v) => title.includes(v))) return sum + 4
      if (variants.some((v) => text.includes(v))) return sum + 2
    }
    const group = concepts.find((g) => g.includes(term))
    return sum + (group?.some((v) => words.has(v)) ? 1 : 0)
  }, 0)
  return (
    score +
    (score > 0 && item.href.startsWith('/') ? 2 : 0) +
    (exact === terms.length ? 12 : 0) +
    (title === normalizeSearch(query.trim()) ? 20 : 0)
  )
}
