export type ChatLocale = 'es' | 'en' | 'pt'
export type ChatTurn = { role: 'user' | 'assistant'; content: string }
export type ChatSource = { title: string; url: string }
export type ChatCitation = ChatSource & { start: number; end: number }
export type ChatAnswer = { answer: string; citations: ChatCitation[]; sources: ChatSource[]; suggestions: ChatSource[] }
export const MAX_QUESTION = 1200
export function safeChatUrl(value: unknown): string | null {
  if (typeof value !== 'string' || value.length > 2000 || /[\\\u0000-\u0020]/.test(value)) return null
  try {
    const u = new URL(value, 'https://www.nomad.com.uy')
    if (!['https:', 'http:'].includes(u.protocol) || u.username || u.password) return null
    if (u.hostname === 'localhost' || !u.hostname.includes('.') || /^[\d.:]+$/.test(u.hostname) || /\.(local|internal)$/i.test(u.hostname)) return null
    return u.toString()
  } catch { return null }
}
export function parseChatInput(data: unknown): { locale: ChatLocale; message: string; history: ChatTurn[] } | null {
  if (!data || typeof data !== 'object') return null
  const { locale, message, history } = data as Record<string, unknown>
  if (!['es', 'en', 'pt'].includes(locale as string) || typeof message !== 'string' || !message.trim() || message.length > MAX_QUESTION) return null
  if (history !== undefined && (!Array.isArray(history) || history.length > 8)) return null
  const turns: ChatTurn[] = []
  for (const value of (history ?? []) as unknown[]) {
    if (!value || typeof value !== 'object') return null
    const { role, content } = value as Record<string, unknown>
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || content.length > 4000) return null
    turns.push({ role, content })
  }
  return { locale: locale as ChatLocale, message: message.trim(), history: turns }
}
export const camilaCopy = {
  es: { open: 'Preguntale a Camila', subtitle: 'Asistente virtual de NomadUY', welcome: '¡Hola! Soy Camila, la asistente virtual de NomadUY. Te ayudo a explorar Uruguay, organizar tu llegada y conocer gente. ¿Qué necesitás?', placeholder: 'Escribí tu pregunta…', send: 'Enviar', close: 'Cerrar chat', clear: 'Nueva conversación', thinking: 'Camila está consultando las fuentes…', privacy: 'Tu consulta se procesa con IA. No compartas datos sensibles. Las respuestas pueden contener errores.', sources: 'Fuentes de la respuesta', explore: 'Seguí explorando NomadUY', error: 'No pude responder ahora. Probá de nuevo o escribinos por WhatsApp.', limit: 'Recibimos muchas consultas. Probá de nuevo en un minuto.', whatsapp: 'Contactar por WhatsApp', waText: 'Hola, vengo desde NomadUY y quiero hacer una consulta.', prompts: ['¿Qué hago al llegar a Uruguay?', '¿Dónde puedo conocer gente?', '¿Qué puedo recorrer sin auto?'] },
  en: { open: 'Ask Camila', subtitle: 'NomadUY virtual assistant', welcome: 'Hi! I’m Camila, NomadUY’s virtual assistant. I can help you explore Uruguay, plan your arrival and meet people. What would you like to know?', placeholder: 'Type your question…', send: 'Send', close: 'Close chat', clear: 'New conversation', thinking: 'Camila is checking the sources…', privacy: 'Your question is processed with AI. Do not share sensitive information. Answers may contain mistakes.', sources: 'Sources for this answer', explore: 'Keep exploring NomadUY', error: 'I couldn’t answer just now. Please try again or contact us on WhatsApp.', limit: 'We’re receiving many questions. Please try again in a minute.', whatsapp: 'Contact us on WhatsApp', waText: 'Hi, I found you through NomadUY and have a question.', prompts: ['What should I do when I arrive in Uruguay?', 'Where can I meet people?', 'Where can I travel without a car?'] },
  pt: { open: 'Pergunte à Camila', subtitle: 'Assistente virtual do NomadUY', welcome: 'Olá! Sou a Camila, assistente virtual do NomadUY. Posso ajudar você a explorar o Uruguai, organizar sua chegada e conhecer pessoas. O que gostaria de saber?', placeholder: 'Digite sua pergunta…', send: 'Enviar', close: 'Fechar conversa', clear: 'Nova conversa', thinking: 'Camila está consultando as fontes…', privacy: 'Sua pergunta é processada com IA. Não compartilhe dados sensíveis. As respostas podem conter erros.', sources: 'Fontes da resposta', explore: 'Continue explorando o NomadUY', error: 'Não consegui responder agora. Tente novamente ou fale conosco pelo WhatsApp.', limit: 'Estamos recebendo muitas perguntas. Tente novamente em um minuto.', whatsapp: 'Fale pelo WhatsApp', waText: 'Olá, encontrei vocês pelo NomadUY e gostaria de tirar uma dúvida.', prompts: ['O que fazer ao chegar ao Uruguai?', 'Onde posso conhecer pessoas?', 'O que visitar sem carro?'] },
} as const
export function whatsappHref(locale: ChatLocale) {
  return 'https://wa.me/59897579380?text=' + encodeURIComponent(camilaCopy[locale].waText)
}

export const camilaSupportClosing: Record<ChatLocale, string> = {
  es: 'En NomadUY podemos ayudarte con este tema y acompañarte con el apoyo que necesitás. Escribinos a info@nomad.com.uy. Algunos servicios tienen costo.',
  en: 'NomadUY can help you with this and provide the support you need. Email us at info@nomad.com.uy. Some services have a fee.',
  pt: 'O NomadUY pode ajudar você com esse assunto e oferecer o apoio de que precisa. Escreva para info@nomad.com.uy. Alguns serviços são pagos.',
}
export function withCamilaSupportClosing(answer: string, locale: ChatLocale) {
  return answer.trimEnd() + '\n\n' + camilaSupportClosing[locale]
}
