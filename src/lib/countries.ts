import type { Locale } from '@/i18n/strings'

// Countries offered in the phone field (ISO 3166-1 alpha-2). TODO(backend): use the API's list if it has a longer one.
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

// Calling codes of those countries
const DIAL: Record<string, string> = {
  PS: '970',
  EG: '20',
  JO: '962',
  SA: '966',
  AE: '971',
  KW: '965',
  QA: '974',
  BH: '973',
  OM: '968',
  LB: '961',
  SY: '963',
  IQ: '964',
  YE: '967',
  SD: '249',
  LY: '218',
  TN: '216',
  DZ: '213',
  MA: '212',
  TR: '90',
  MY: '60',
  ID: '62',
  PK: '92',
  GB: '44',
  US: '1',
  CA: '1',
  AU: '61',
  DE: '49',
  FR: '33',
  NL: '31',
  BE: '32',
  SE: '46',
  NO: '47',
  DK: '45',
  CH: '41',
  AT: '43',
  IT: '39',
  ES: '34',
  IE: '353',
}

// Regional-indicator flag of a country code
const flag = (code: string) => String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))

// Country list for the phone field: flag, calling code and the name in the page's language, sorted by name
export function dialCodes(locale: Locale) {
  const names = new Intl.DisplayNames(locale, { type: 'region' })
  return COUNTRY_CODES.map((code) => ({ code, dial: `+${DIAL[code]}`, flag: flag(code), name: names.of(code) ?? code })).sort((a, b) =>
    a.name.localeCompare(b.name, locale),
  )
}

export type DialCode = ReturnType<typeof dialCodes>[number]

export const DEFAULT_COUNTRY = 'PS'
