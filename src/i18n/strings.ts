// UI labels per language. Page content lives in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  // header
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  home: 'الصفحة الرئيسية',
  chatWhatsapp: 'تواصل معنا على واتساب',
  contribute: 'ساهم',
  // footer
  siteLinks: 'روابط الموقع',
  links: 'روابط',
  contributeNow: 'ساهم الآن',
  contactUs: 'تواصل معنا',
  messageWhatsapp: 'راسلنا على واتساب',
  rights: (name: string) => `جمعية ${name}. جميع الحقوق محفوظة.`,
  backToTop: 'العودة للأعلى',
  // about
  since: 'منذ',
  vision: 'رؤيتنا',
  // hero photos
  gallery: 'معرض صور',
  fromField: 'من الميدان',
  prevPhoto: (caption: string) => `الصورة السابقة: ${caption}`,
  nextPhoto: (caption: string) => `الصورة التالية: ${caption}`,
  play: 'تشغيل',
  pause: 'إيقاف',
  // campaigns
  category: { food: 'توفير الطعام', health: 'صحة وطوارئ' },
  of: 'من',
  raisedFor: (title: string) => `ما جُمع لحملة ${title}`,
  details: 'التفاصيل',
  contributeTo: (title: string) => `ساهم في حملة ${title}`,
  contributors: (n: string) => `المساهمون: ${n}`,
  daysLeft: (n: number) => (n === 1 ? 'باقي يوم واحد' : n === 2 ? 'باقي يومان' : n <= 10 ? `باقي ${n} أيام` : `باقي ${n} يومًا`),
  allCampaigns: 'كل الحملات',
  allStories: 'كل قصص النجاح',
  completed: 'اكتملت',
  seeImpact: 'تفاصيل الأثر',
  prevCampaign: 'الحملة السابقة',
  nextCampaign: 'الحملة التالية',
  trust: ['جمعية موثقة رسميًا', 'دفع آمن 100%', 'إيصال تبرع فوري'],
  quote: (text: string) => `«${text}»`,
  // next goal
  raisedSoFar: 'جُمع حتى الآن',
  ofGoal: (target: string, pct: string) => `من هدف ${target} · ${pct}`,
}

export type Strings = typeof ar

const en: Strings = {
  menu: 'Menu',
  closeMenu: 'Close menu',
  home: 'Home page',
  chatWhatsapp: 'Chat with us on WhatsApp',
  contribute: 'Contribute',
  siteLinks: 'Site links',
  links: 'Explore',
  contributeNow: 'Contribute now',
  contactUs: 'Contact us',
  messageWhatsapp: 'Message us on WhatsApp',
  rights: (name: string) => `${name}. All rights reserved.`,
  backToTop: 'Back to top',
  since: 'Since',
  vision: 'Our vision',
  gallery: 'Photo gallery',
  fromField: 'From the field',
  prevPhoto: (caption: string) => `Previous photo: ${caption}`,
  nextPhoto: (caption: string) => `Next photo: ${caption}`,
  play: 'Play',
  pause: 'Pause',
  category: { food: 'Food', health: 'Health and emergency' },
  of: 'of',
  raisedFor: (title: string) => `Raised for ${title}`,
  details: 'Details',
  contributeTo: (title: string) => `Contribute to ${title}`,
  contributors: (n: string) => `${n} contributors`,
  daysLeft: (n: number) => (n === 1 ? '1 day left' : `${n} days left`),
  allCampaigns: 'All campaigns',
  allStories: 'All success stories',
  completed: 'Completed',
  seeImpact: 'See the impact',
  prevCampaign: 'Previous campaign',
  nextCampaign: 'Next campaign',
  trust: ['Officially registered charity', '100% secure payment', 'Instant receipt'],
  quote: (text: string) => `“${text}”`,
  raisedSoFar: 'Raised so far',
  ofGoal: (target: string, pct: string) => `of ${target} goal · ${pct}`,
}

export const strings: Record<Locale, Strings> = { ar, en }

// Each language and where it lives
export const locales: Record<Locale, { name: string; short: string; dir: 'rtl' | 'ltr'; base: string }> = {
  ar: { name: 'العربية', short: 'عربي', dir: 'rtl', base: '/' },
  en: { name: 'English', short: 'EN', dir: 'ltr', base: '/en/' },
}
