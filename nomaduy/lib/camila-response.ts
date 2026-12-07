import { safeChatUrl, type ChatCitation, type ChatSource } from './camila'

type OutputPart = { type?: string; text?: string; annotations?: { type?: string; start_index?: number; end_index?: number; url?: string; title?: string }[] }
export function readCamilaResponse(data: { output?: { type?: string; content?: OutputPart[] }[] }) {
  let answer = ''
  const citations: ChatCitation[] = []
  for (const output of data.output ?? []) {
    if (output.type !== 'message') continue
    for (const part of output.content ?? []) {
      if (part.type !== 'output_text' || typeof part.text !== 'string') continue
      const offset = answer.length
      for (const annotation of part.annotations ?? []) {
        const url = safeChatUrl(annotation.url)
        const start = annotation.start_index, end = annotation.end_index
        if (annotation.type === 'url_citation' && url && Number.isInteger(start) && Number.isInteger(end) && start! >= 0 && end! > start! && end! <= part.text.length) {
          citations.push({ start: offset + start!, end: offset + end!, url, title: annotation.title?.slice(0, 200) || new URL(url).hostname })
        }
      }
      answer += part.text + '\n'
    }
  }
  const sources: ChatSource[] = [...new Map(citations.map(c => [c.url, { title: c.title, url: c.url }])).values()]
  return { answer: answer.trim(), citations, sources }
}
