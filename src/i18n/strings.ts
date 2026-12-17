// UI labels per language. Page content lives in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  // header
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  home: 'الصفحة الرئيسية',
  chatWhatsapp: 'تواصل معنا على واتساب',
  contribute: 'ساهم',
  // hero photos
  fromField: 'صور من الميدان',
  showPhoto: (caption: string) => `اعرض: ${caption}`,
  // footer
  siteLinks: 'روابط الموقع',
  links: 'روابط',
  contributeNow: 'ساهم الآن',
  contactUs: 'تواصل معنا',
  messageWhatsapp: 'راسلنا على واتساب',
  contactDetails: 'بيانات التواصل',
  callUs: 'اتصل بنا',
  rights: (name: string) => `جمعية ${name}. جميع الحقوق محفوظة.`,
  backToTop: 'العودة للأعلى',
  // about
  since: 'منذ',
  vision: 'رؤيتنا',
  // campaigns
  category: { food: 'توفير الطعام', health: 'صحة وطوارئ' },
  of: 'من',
  raisedFor: (title: string) => `ما جُمع لحملة ${title}`,
  details: 'التفاصيل',
  contributeTo: (title: string) => `ساهم في حملة ${title}`,
  backers: (n: string) => `${n} مساهمًا`,
  stillNeeded: 'باقي',
  raisedPct: (n: number) => `جُمع ${n}%`,
  daysLeft: (n: number) => (n === 1 ? 'باقي يوم واحد' : n === 2 ? 'باقي يومان' : n <= 10 ? `باقي ${n} أيام` : `باقي ${n} يومًا`),
  allCampaigns: 'كل الحملات',
  otherCampaigns: 'حملات مفتوحة أخرى',
  prevCampaign: 'الحملة السابقة',
  nextCampaign: 'الحملة التالية',
  raised: 'جُمع',
  goal: 'الهدف',
  // campaigns page
  campaigns: 'الحملات',
  breadcrumb: 'مسار الصفحة',
  openCampaigns: 'حملة مفتوحة',
  raisedSoFar: 'جُمع حتى الآن',
  contributorsLabel: 'مساهمًا',
  filterField: 'المجال',
  all: 'الكل',
  search: 'ابحث عن حملة',
  sortBy: 'الترتيب',
  sorts: { near: 'الأقرب لهدفها', ending: 'تنتهي قريبًا', need: 'الأكثر احتياجًا' },
  found: (n: number) => (n === 0 ? 'لا نتائج' : n === 1 ? 'حملة واحدة' : n === 2 ? 'حملتان' : n <= 10 ? `${n} حملات` : `${n} حملة`),
  noResults: 'لا توجد حملة تطابق بحثك',
  noResultsHint: 'جرّب كلمة أخرى، أو اعرض كل الحملات.',
  showAll: 'عرض كل الحملات',
}

export type Strings = typeof ar

const en: Strings = {
  menu: 'Menu',
  closeMenu: 'Close menu',
  home: 'Home page',
  chatWhatsapp: 'Chat with us on WhatsApp',
  contribute: 'Contribute',
  fromField: 'Photos from the field',
  showPhoto: (caption: string) => `Show: ${caption}`,
  siteLinks: 'Site links',
  links: 'Explore',
  contributeNow: 'Contribute now',
  contactUs: 'Contact us',
  messageWhatsapp: 'Message us on WhatsApp',
  contactDetails: 'Contact details',
  callUs: 'Call us',
  rights: (name: string) => `${name}. All rights reserved.`,
  backToTop: 'Back to top',
  since: 'Since',
  vision: 'Our vision',
  category: { food: 'Food', health: 'Health and emergency' },
  of: 'of',
  raisedFor: (title: string) => `Raised for ${title}`,
  details: 'Details',
  contributeTo: (title: string) => `Contribute to ${title}`,
  backers: (n: string) => `${n} contributors`,
  stillNeeded: 'Still needed',
  raisedPct: (n: number) => `${n}% raised`,
  daysLeft: (n: number) => (n === 1 ? '1 day left' : `${n} days left`),
  allCampaigns: 'All campaigns',
  otherCampaigns: 'More open campaigns',
  prevCampaign: 'Previous campaign',
  nextCampaign: 'Next campaign',
  raised: 'Raised',
  goal: 'Goal',
  campaigns: 'Campaigns',
  breadcrumb: 'Breadcrumb',
  openCampaigns: 'Open campaigns',
  raisedSoFar: 'Raised so far',
  contributorsLabel: 'Contributors',
  filterField: 'Field',
  all: 'All',
  search: 'Search campaigns',
  sortBy: 'Sort by',
  sorts: { near: 'Nearest its goal', ending: 'Ending soon', need: 'Most needed' },
  found: (n: number) => (n === 0 ? 'No results' : n === 1 ? '1 campaign' : `${n} campaigns`),
  noResults: 'No campaign matches your search',
  noResultsHint: 'Try another word, or show all campaigns.',
  showAll: 'Show all campaigns',
}

export const strings: Record<Locale, Strings> = { ar, en }

// Each language and where it lives
export const locales: Record<Locale, { name: string; short: string; dir: 'rtl' | 'ltr'; base: string }> = {
  ar: { name: 'العربية', short: 'عربي', dir: 'rtl', base: '/' },
  en: { name: 'English', short: 'EN', dir: 'ltr', base: '/en/' },
}
