// UI labels per language. Page content is in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى',
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  previous: 'السابق',
  next: 'التالي',
  raised: 'جُمع',
  of: 'من',
  remaining: (sum: string) => `باقي ${sum} لنكملها`,
  completed: 'اكتملت الحملة بفضلكم',
  yourGift: 'عيديتك',
  chooseAmount: 'اختر المبلغ',
  otherAmount: 'أو اكتب مبلغًا آخر',
  anyAmount: 'كل مبلغ يقرّب العيد من طفل',
  wrongAmount: 'اكتب مبلغًا من \u200E$1 إلى \u200E$50,000',
  name: 'الاسم (اختياري)',
  email: 'بريدك الإلكتروني، ليصلك الإيصال',
  wrongEmail: 'اكتب بريدًا صحيحًا ليصلك الإيصال',
  giveSum: (sum: string) => `قدّم ${sum}`,
  sending: 'لحظة من فضلك..',
  failed: 'لم تكتمل العملية، ولم يُخصم أي مبلغ. حاول مرة أخرى.',
  test: 'نسخة تجريبية: لن يُخصم أي مبلغ',
  safe: 'دفع آمن عبر مزوّد مرخّص',
  agree: 'بمتابعتك توافق على',
  and: 'و',
  terms: 'الشروط والأحكام',
  refund: 'سياسة الاسترداد',
  share: 'شارك الحملة',
  copied: 'نُسخ الرابط',
  story: 'عن الحملة',
  campaigns: 'حملات العيد',
  otherCampaigns: 'حملات أخرى للعيد',
  gave: (sum: string, campaign: string) => `مساهمتك: ${sum} في «${campaign}»`,
  updated: 'آخر تحديث',
  policies: 'السياسات',
  follow: { facebook: 'تشاركي على فيسبوك', instagram: 'تشاركي على إنستغرام', youtube: 'تشاركي على يوتيوب' },
  daysToEid: (n: number) => {
    if (n === 1) return 'باقي يوم واحد على العيد'
    if (n === 2) return 'باقي يومان على العيد'
    const rest = n % 100
    return `باقي ${n} ${rest < 3 ? 'يوم' : rest < 11 ? 'أيام' : 'يومًا'} على العيد`
  },
}

export type Strings = typeof ar

const en: Strings = {
  skipToContent: 'Skip to content',
  menu: 'Menu',
  closeMenu: 'Close menu',
  previous: 'Previous',
  next: 'Next',
  raised: 'Raised',
  of: 'of',
  remaining: (sum) => `${sum} left to go`,
  completed: 'Completed, thanks to you',
  yourGift: 'Your gift',
  chooseAmount: 'Choose an amount',
  otherAmount: 'Or enter another amount',
  anyAmount: 'Every amount brings Eid closer to a child',
  wrongAmount: 'Enter an amount from $1 to $50,000',
  name: 'Name (optional)',
  email: 'Email, for your receipt',
  wrongEmail: 'Enter a valid email for your receipt',
  giveSum: (sum) => `Give ${sum}`,
  sending: 'One moment..',
  failed: 'The payment did not go through and nothing was charged. Please try again.',
  test: 'Test version: nothing will be charged',
  safe: 'Safe payment with a licensed provider',
  agree: 'By continuing you agree to the',
  and: 'and the ',
  terms: 'terms',
  refund: 'refund policy',
  share: 'Share the campaign',
  copied: 'Link copied',
  story: 'About the campaign',
  campaigns: 'Eid campaigns',
  otherCampaigns: 'More Eid campaigns',
  gave: (sum, campaign) => `Your gift: ${sum} to “${campaign}”`,
  updated: 'Last updated',
  policies: 'Policies',
  follow: { facebook: 'Tasharuky on Facebook', instagram: 'Tasharuky on Instagram', youtube: 'Tasharuky on YouTube' },
  daysToEid: (n) => `${n} ${n === 1 ? 'day' : 'days'} until Eid`,
}

export const strings = { ar, en }

// name, short: labels of the language link
export const locales = {
  ar: { base: '/', name: 'العربية', short: 'ع' },
  en: { base: '/en', name: 'English', short: 'EN' },
} as const
