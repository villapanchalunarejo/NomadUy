import {siteLanguages} from '@/lib/languages'
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: siteLanguages,
  defaultLocale: 'es',
  localePrefix: 'as-needed', // Spanish URLs have no prefix: / not /es/
})
