// UI labels per language. Page content is in src/data.

export type Locale = 'ar' | 'en'

const ar = {
  skipToContent: 'تخطَّ إلى المحتوى',
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  add: 'أضف',
  addThis: (gift: string) => `أضف ${gift}`,
  more: (gift: string) => `زِد واحدة: ${gift}`,
  less: (gift: string) => `أنقص واحدة: ${gift}`,
  remove: (gift: string) => `احذف ${gift}`,
  count: (gift: string) => `العدد: ${gift}`,
  raised: 'جُمع',
  of: 'من',
  progress: (percent: number) => `جُمع ${percent}% من الهدف`,
  closest: 'الأقرب للاكتمال',
  completed: 'اكتمل الهدف',
  safe: 'دفع آمن، ولا نخزّن بيانات بطاقتك',
  yourGift: 'ظرف عيديتك',
  empty: 'اختر هدية، وستجدها هنا.',
  chooseFirst: 'اختر هدية أو اكتب مبلغًا أولًا.',
  wrongAmount: 'اكتب مبلغًا من \u200E$1 إلى \u200E$50,000',
  total: 'المجموع',
  give: 'قدّم عيديتك',
  finish: 'أكمل عيديتك',
  email: 'بريدك الإلكتروني، ليصلك الإيصال',
  wrongEmail: 'اكتب بريدًا صحيحًا ليصلك الإيصال',
  giveSum: (sum: string) => `قدّم ${sum}`,
  sending: 'لحظة من فضلك..',
  failed: 'لم تكتمل العملية، ولم يُخصم أي مبلغ. حاول مرة أخرى.',
  noAnswer: 'تعذّر الاتصال الآن. تحقق من الإنترنت وحاول مرة أخرى، أو تواصل معنا.',
  agree: 'بمتابعتك توافق على',
  and: 'و',
  terms: 'الشروط',
  refund: 'سياسة الاسترداد',
  copied: 'نُسخ الرابط',
  gave: (sum: string) => `مساهمتك: ${sum}`,
  reference: 'رقم العملية',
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

type Strings = typeof ar

const en: Strings = {
  skipToContent: 'Skip to content',
  menu: 'Menu',
  closeMenu: 'Close menu',
  add: 'Add',
  addThis: (gift) => `Add: ${gift}`,
  more: (gift) => `One more: ${gift}`,
  less: (gift) => `One less: ${gift}`,
  remove: (gift) => `Remove: ${gift}`,
  count: (gift) => `Count: ${gift}`,
  raised: 'Raised',
  of: 'of',
  progress: (percent) => `${percent}% of the goal raised`,
  closest: 'Almost there',
  completed: 'Goal reached',
  safe: 'Safe payment. We never store your card',
  yourGift: 'Your Eid envelope',
  empty: 'Choose a gift and it will show here.',
  chooseFirst: 'Choose a gift or enter an amount first.',
  wrongAmount: 'Enter an amount from $1 to $50,000',
  total: 'Total',
  give: 'Give your gift',
  finish: 'Complete your gift',
  email: 'Email, for your receipt',
  wrongEmail: 'Enter a valid email for your receipt',
  giveSum: (sum) => `Give ${sum}`,
  sending: 'One moment..',
  failed: 'The payment did not go through and nothing was charged. Please try again.',
  noAnswer: 'We could not connect. Check your internet and try again, or contact us.',
  agree: 'By continuing you agree to the',
  and: 'and the ',
  terms: 'terms',
  refund: 'refund policy',
  copied: 'Link copied',
  gave: (sum) => `Your gift: ${sum}`,
  reference: 'Reference',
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
