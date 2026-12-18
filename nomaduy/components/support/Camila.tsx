"use client"

import { localizeHref } from '@/lib/locale'
import { camilaTextParts } from '@/lib/camila-links'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { camilaCopy, MAX_QUESTION, safeChatUrl, whatsappHref, type ChatAnswer, type ChatLocale, type ChatTurn, type ChatCitation } from '@/lib/camila'

type Message = ChatTurn & Partial<ChatAnswer>
function ChatIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l-4 3 1.4-6A8.5 8.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M7 10h8M7 14h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg> }
function PhoneIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.8 11.6a9 9 0 0 1-13.1 8L3 21l1.4-4.6a9 9 0 1 1 16.4-4.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="m8 7 2 3-1 1c1 2 2 3 4 4l1-1 3 2c-1 3-4 2-7-1s-5-6-2-8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg> }
function AnswerText({ text, citations = [], locale }: { text: string; citations?: ChatCitation[]; locale: ChatLocale }) {
  const nodes: ReactNode[] = []
  let cursor = 0
  for (const [i, cite] of [...citations].sort((a,b) => a.start - b.start).entries()) {
    const url = safeChatUrl(cite.url)
    if (!url || cite.start < cursor || cite.end > text.length) continue
    nodes.push(text.slice(cursor, cite.start))
    nodes.push(<a href={url} target="_blank" rel="noopener noreferrer" className="camila-citation" key={i} aria-label={cite.title}>[{i + 1}]</a>)
    cursor = cite.end
  }
  nodes.push(text.slice(cursor))
  return <div className="camila-answer">{nodes.flatMap((node, nodeIndex) => typeof node === 'string'
    ? camilaTextParts(node, locale).map((part, partIndex) => part.href
      ? <a href={part.href} key={'link-' + nodeIndex + '-' + partIndex} {...(part.href.startsWith('mailto:') ? {} : {target: '_blank', rel: 'noopener noreferrer'})}>{part.text}</a>
      : part.text)
    : node)}</div>
}
export default function Camila({ locale, enabled = false }: { locale: ChatLocale; enabled?: boolean }) {
  const t = camilaCopy[locale]
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const transcript = useRef<HTMLDivElement>(null)
  const pending = useRef<AbortController | null>(null)
  const active = useRef(0)

  useEffect(() => {
    if (open && !dialog.current?.open) { dialog.current?.showModal(); input.current?.focus() }
    else if (!open && dialog.current?.open) dialog.current.close()
  }, [open])
  useEffect(() => {
    transcript.current?.scrollTo({ top: transcript.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading, error])
  useEffect(() => () => { active.current++; pending.current?.abort() }, [])

  useEffect(() => {
    if (!enabled) return
    function loadPlan(event: Event) {
      const draft = (event as CustomEvent<string>).detail
      if (typeof draft !== 'string') return
      setQuestion(draft.slice(0, MAX_QUESTION))
      setOpen(true)
    }
    window.addEventListener('nomad:plan', loadPlan)
    return () => window.removeEventListener('nomad:plan', loadPlan)
  }, [enabled])

  function clear() {
    active.current++; pending.current?.abort(); setMessages([]); setLoading(false); setError(''); setQuestion(''); input.current?.focus()
  }
  async function send(value: string) {
    const message = value.trim()
    if (!message || message.length > MAX_QUESTION || loading) return
    const id = ++active.current
    const history = messages.slice(-8).map(({ role, content }) => ({ role, content: content.slice(0, 4000) }))
    setMessages(previous => [...previous, { role: 'user' as const, content: message }].slice(-30)); setQuestion(''); setError(''); setLoading(true)
    const controller = new AbortController(); pending.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 75_000)
    try {
      const response = await fetch('/api/camila', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ locale, message, history }), signal: controller.signal })
      const data = await response.json()
      if (!response.ok || typeof data.answer !== 'string') throw new Error(response.status === 429 ? t.limit : t.error)
      if (id !== active.current) return
      setMessages(previous => [...previous, { ...data, role: 'assistant' as const, content: data.answer }].slice(-30))
    } catch (reason) {
      if (id !== active.current) return
      setError(reason instanceof Error && reason.name !== 'AbortError' ? reason.message : t.error)
      setQuestion(message)
    } finally {
      window.clearTimeout(timeout)
      if (id === active.current) { setLoading(false); pending.current = null }
    }
  }
  function submit(event: FormEvent) { event.preventDefault(); void send(question) }
  return <>
    <div className="support-actions" role="group" aria-label="NomadUY">
      <a data-button-kind="secondary" className="support-personal" href={localizeHref('/ayuda-personalizada',locale)}>
        {{de:'Persönliche Unterstützung',zh:'个性化协助',es:'Ayuda personalizada',en:'Personal support',pt:'Ajuda personalizada',ru:"Персональная поддержка",uk:"Особиста підтримка",sr:"Лична подршка"}[locale]}
      </a>
      <a data-button-kind="secondary" className="support-whatsapp" href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp}>
        <PhoneIcon/><span className="support-full-label">{t.whatsapp}</span><span className="support-short-label">WhatsApp</span>
      </a>
      {enabled && <button data-button-kind="secondary" ref={launcher} type="button" className="support-camila" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-controls="camila-chat" aria-label={t.open}>
        <ChatIcon/><span className="support-full-label">{t.open}</span><span className="support-short-label">Camila</span>
      </button>}
    </div>
    <dialog ref={dialog} id="camila-chat" className="camila-dialog" aria-labelledby="camila-title" onCancel={() => setOpen(false)} onClose={() => { setOpen(false); launcher.current?.focus() }} onClick={event => { if (event.target === dialog.current) { const rect = dialog.current.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false) } }}>
      <div className="camila-shell">
        <header className="camila-header">
          <div className="camila-avatar" aria-hidden="true">C<span/></div>
          <div><h2 id="camila-title">Camila</h2><p>{t.subtitle}</p></div>
          <button data-button-kind="icon" type="button" onClick={() => setOpen(false)} aria-label={t.close} className="camila-close">×</button>
        </header>
        <div className="camila-transcript" ref={transcript} role="log" aria-live="polite" aria-relevant="additions text" tabIndex={0}>
          <div className="camila-message camila-message-assistant"><p>{t.welcome}</p>
            <p>{{de:'Für persönliche Unterstützung kannst du das NomadUY-Team über WhatsApp kontaktieren.',zh:'如需个性化协助，可以通过 WhatsApp 联系 NomadUY 团队。',es:'Si querés que te acompañemos personalmente, podés hablar con el equipo de NomadUY por WhatsApp.',en:'For personal support, you can talk to the NomadUY team on WhatsApp.',pt:'Se quiser ajuda personalizada, fale com a equipe do NomadUY pelo WhatsApp.',ru:"Для личной поддержки вы можете обратиться к команде NomadUY в WhatsApp.",uk:"Щоб отримати особисту підтримку, ви можете поговорити з командою NomadUY у WhatsApp.",sr:"За личну подршку, можете разговарати са NomadUY тимом на WhatsApp-у."}[locale]}</p></div>
          {messages.length === 0 && <div className="camila-prompts">{t.prompts.map(prompt => <button data-button-kind="secondary" key={prompt} type="button" onClick={() => void send(prompt)} disabled={loading}>{prompt}</button>)}</div>}
          {messages.map((message, index) => <article key={index} className={'camila-message camila-message-' + message.role} aria-label={message.role === 'assistant' ? 'Camila' : undefined}>
            <AnswerText locale={locale} text={message.content} citations={message.citations}/>
            {message.sources && message.sources.length > 0 && <div className="camila-sources"><strong>{t.sources}</strong>{message.sources.filter(source => safeChatUrl(source.url)).map(source => <a key={source.url} href={safeChatUrl(source.url)!} target="_blank" rel="noopener noreferrer">{source.title}</a>)}</div>}
            {message.suggestions && message.suggestions.length > 0 && <div className="camila-sources camila-suggestions"><strong>{t.explore}</strong>{message.suggestions.filter(source => safeChatUrl(source.url)).map(source => <a key={source.url} href={safeChatUrl(source.url)!} target="_blank" rel="noopener noreferrer">{source.title}</a>)}</div>}
          </article>)}
          {loading && <p className="camila-thinking" role="status"><span/>{t.thinking}</p>}
          {error && <div className="camila-error" role="alert"><p>{error}</p><a href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a></div>}
        </div>
        <footer className="camila-compose">
          <form onSubmit={submit}>
            <label className="camila-sr-only" htmlFor="camila-question">{t.placeholder}</label>
            <textarea ref={input} id="camila-question" value={question} maxLength={MAX_QUESTION} rows={2} placeholder={t.placeholder} onChange={event => setQuestion(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void send(question) } }}/>
            <button data-button-kind="icon" type="submit" disabled={loading || !question.trim()} aria-label={t.send}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m21 3-7 18-4-7-7-4 18-7Z"/><path d="m10 14 11-11"/></svg></button>
          </form>
          <div className="camila-tools"><a href={localizeHref('/ayuda-personalizada',locale)} onClick={()=>setOpen(false)}>{{de:'Persönliche Unterstützung',zh:'个性化协助',es:'Ayuda personalizada',en:'Personal support',pt:'Ajuda personalizada',ru:"Персональная поддержка",uk:"Особиста підтримка",sr:"Лична подршка"}[locale]}</a><button data-button-kind="secondary" type="button" onClick={clear}>{t.clear}</button><a href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
          <p className="camila-privacy">{t.privacy}</p>
        </footer>
      </div>
    </dialog>
  </>
}
