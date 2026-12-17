import type { Locale } from '@/i18n/strings'

// Countries offered at checkout (ISO 3166-1 alpha-2). TODO(backend): use the API's list if it has a longer one.
export const COUNTRY_CODES = [
  'PS',
  'EG',
  'JO',
  'SA',
  'AE',
  'KW',
  'QA',
  'BH',
  'OM',
  'LB',
  'SY',
  'IQ',
  'YE',
  'SD',
  'LY',
  'TN',
  'DZ',
  'MA',
  'TR',
  'MY',
  'ID',
  'PK',
  'GB',
  'US',
  'CA',
  'AU',
  'DE',
  'FR',
  'NL',
  'BE',
  'SE',
  'NO',
  'DK',
  'CH',
  'AT',
  'IT',
  'ES',
  'IE',
]

// Country name in the page's language, sorted for that language
export function countries(locale: Locale) {
  const names = new Intl.DisplayNames(locale, { type: 'region' })
  return COUNTRY_CODES.map((code) => ({ code, name: names.of(code) ?? code })).sort((a, b) => a.name.localeCompare(b.name, locale))
}
