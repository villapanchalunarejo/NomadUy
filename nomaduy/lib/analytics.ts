/** Fixed, non-personal event fields only. Never send search terms, form values or URL queries. */
export const analyticsConsentKey = 'nomaduy-analytics-consent-v1'
type EventName = 'sign_up' | 'signup_submitted' | 'generate_lead' | 'join_group' | 'nomad_contact_click' | 'nomad_guide_download' | 'nomad_search_empty' | 'nomad_topic_click'
type EventFields = { form_id?: string; service_category?: string; method?: 'email'; channel?: 'whatsapp' | 'email'; search_area?: 'site' | 'services'; result_count?: number }
export function trackNomadEvent(name: EventName, fields: EventFields = {}) {
  if (typeof window === 'undefined') return
  try {
    if (window.localStorage.getItem(analyticsConsentKey) !== 'granted' || !window.gtag) return
    const safe: Record<string, string | number> = {}
    for (const [key, value] of Object.entries(fields)) {
      if (key === 'result_count' && typeof value === 'number' && Number.isFinite(value)) safe[key] = Math.max(0, Math.min(10000, value))
      else if (['form_id','service_category','method','channel','search_area'].includes(key) && typeof value === 'string' && /^[a-z0-9_-]{1,50}$/.test(value)) safe[key] = value
    }
    const language = document.documentElement.lang
    if (['es','en','pt','de','zh','ru','uk','sr','fr'].includes(language)) safe.language = language
    window.gtag('event', name, {...safe, send_to: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ?? 'G-2DYVK5HH2K', page_location: window.location.origin + window.location.pathname})
  } catch { /* Analytics must never interrupt a form or navigation. */ }
}
