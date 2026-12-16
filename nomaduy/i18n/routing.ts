import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['es', 'en', 'pt', 'de', 'zh'],
  defaultLocale: 'es',
  localePrefix: 'as-needed', // Spanish URLs have no prefix: / not /es/
})
