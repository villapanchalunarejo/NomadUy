export type ChatLocale = 'es' | 'en' | 'pt' | 'de' | 'zh'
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
  if (!['es', 'en', 'pt', 'de', 'zh'].includes(locale as string) || typeof message !== 'string' || !message.trim() || message.length > MAX_QUESTION) return null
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
de: {"open": "Frag Camila", "subtitle": "Virtuelle Assistentin von NomadUY", "welcome": "Hallo! Ich bin Camila, die virtuelle Assistentin von NomadUY. Ich helfe dir, Uruguay kennenzulernen, deine Ankunft zu planen und Kontakte zu finden. Was möchtest du wissen?", "placeholder": "Deine Frage…", "send": "Senden", "close": "Chat schließen", "clear": "Neues Gespräch", "thinking": "Camila prüft die Quellen…", "privacy": "Deine Frage wird mit KI verarbeitet. Teile keine sensiblen Daten. Antworten können Fehler enthalten.", "sources": "Quellen zur Antwort", "explore": "Weiter bei NomadUY entdecken", "error": "Ich konnte gerade nicht antworten. Versuche es erneut oder kontaktiere uns über WhatsApp.", "limit": "Wir erhalten gerade viele Anfragen. Bitte versuche es in einer Minute erneut.", "whatsapp": "Kontakt über WhatsApp", "waText": "Hallo, ich komme über NomadUY und habe eine Frage.", "prompts": ["Wie plane ich einen Umzug nach Uruguay?", "Was kostet das Leben in Uruguay?", "Wo kann ich Menschen kennenlernen?"]},
zh: {"open": "向 Camila 提问", "subtitle": "NomadUY 虚拟助手", "welcome": "你好！我是 NomadUY 的虚拟助手 Camila，可以帮助你了解乌拉圭、规划抵达安排及认识新朋友。你想了解什么？", "placeholder": "请输入你的问题…", "send": "发送", "close": "关闭聊天", "clear": "新对话", "thinking": "Camila 正在查询资料…", "privacy": "你的问题将由人工智能处理。请勿提供敏感信息。回答可能存在错误。", "sources": "回答的资料来源", "explore": "继续探索 NomadUY", "error": "暂时无法回答，请重试或通过 WhatsApp 联系我们。", "limit": "目前咨询较多，请稍后再试。", "whatsapp": "通过 WhatsApp 联系", "waText": "你好，我通过 NomadUY 找到你们，希望咨询。", "prompts": ["如何规划搬到乌拉圭？", "乌拉圭的生活成本是多少？", "在哪里可以认识新朋友？"]},

  es: { open: 'Preguntale a Camila', subtitle: 'Asistente virtual de NomadUY', welcome: '¡Hola! Soy Camila, la asistente virtual de NomadUY. Te ayudo a explorar Uruguay, organizar tu llegada y conocer gente. ¿Qué necesitás?', placeholder: 'Escribí tu pregunta…', send: 'Enviar', close: 'Cerrar chat', clear: 'Nueva conversación', thinking: 'Camila está consultando las fuentes…', privacy: 'Tu consulta se procesa con IA. No compartas datos sensibles. Las respuestas pueden contener errores.', sources: 'Fuentes de la respuesta', explore: 'Seguí explorando NomadUY', error: 'No pude responder ahora. Probá de nuevo o escribinos por WhatsApp.', limit: 'Recibimos muchas consultas. Probá de nuevo en un minuto.', whatsapp: 'Contactar por WhatsApp', waText: 'Hola, vengo desde NomadUY y quiero hacer una consulta.', prompts: ['¿Qué hago al llegar a Uruguay?', '¿Dónde puedo conocer gente?', '¿Qué puedo recorrer sin auto?'] },
  en: { open: 'Ask Camila', subtitle: 'NomadUY virtual assistant', welcome: 'Hi! I’m Camila, NomadUY’s virtual assistant. I can help you explore Uruguay, plan your arrival and meet people. What would you like to know?', placeholder: 'Type your question…', send: 'Send', close: 'Close chat', clear: 'New conversation', thinking: 'Camila is checking the sources…', privacy: 'Your question is processed with AI. Do not share sensitive information. Answers may contain mistakes.', sources: 'Sources for this answer', explore: 'Keep exploring NomadUY', error: 'I couldn’t answer just now. Please try again or contact us on WhatsApp.', limit: 'We’re receiving many questions. Please try again in a minute.', whatsapp: 'Contact us on WhatsApp', waText: 'Hi, I found you through NomadUY and have a question.', prompts: ['What should I do when I arrive in Uruguay?', 'Where can I meet people?', 'Where can I travel without a car?'] },
  pt: { open: 'Pergunte à Camila', subtitle: 'Assistente virtual do NomadUY', welcome: 'Olá! Sou a Camila, assistente virtual do NomadUY. Posso ajudar você a explorar o Uruguai, organizar sua chegada e conhecer pessoas. O que gostaria de saber?', placeholder: 'Digite sua pergunta…', send: 'Enviar', close: 'Fechar conversa', clear: 'Nova conversa', thinking: 'Camila está consultando as fontes…', privacy: 'Sua pergunta é processada com IA. Não compartilhe dados sensíveis. As respostas podem conter erros.', sources: 'Fontes da resposta', explore: 'Continue explorando o NomadUY', error: 'Não consegui responder agora. Tente novamente ou fale conosco pelo WhatsApp.', limit: 'Estamos recebendo muitas perguntas. Tente novamente em um minuto.', whatsapp: 'Fale pelo WhatsApp', waText: 'Olá, encontrei vocês pelo NomadUY e gostaria de tirar uma dúvida.', prompts: ['O que fazer ao chegar ao Uruguai?', 'Onde posso conhecer pessoas?', 'O que visitar sem carro?'] },
} as const
export function whatsappHref(locale: ChatLocale) {
  return 'https://wa.me/59897579380?text=' + encodeURIComponent(camilaCopy[locale].waText)
}

export const camilaSupportClosing: Record<ChatLocale, string> = {
 de: 'NomadUY kann dich bei diesem Thema unterstützen. Schreib uns an info@nomad.com.uy. Manche Leistungen sind kostenpflichtig.',
 zh: 'NomadUY 可以为此提供协助。请发送邮件至 info@nomad.com.uy，部分服务收费。',
  es: 'En NomadUY podemos ayudarte con este tema y acompañarte con el apoyo que necesitás. Escribinos a info@nomad.com.uy. Algunos servicios tienen costo.',
  en: 'NomadUY can help you with this and provide the support you need. Email us at info@nomad.com.uy. Some services have a fee.',
  pt: 'O NomadUY pode ajudar você com esse assunto e oferecer o apoio de que precisa. Escreva para info@nomad.com.uy. Alguns serviços são pagos.',
}
export function withCamilaSupportClosing(answer: string, locale: ChatLocale) {
  return answer.trimEnd() + '\n\n' + camilaSupportClosing[locale]
}
