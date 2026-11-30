// Everything here stays inside this page: no links to the live site.
// Replace '#' with real URLs when the pages exist.

export const nav = [
  { label: 'الحملات', href: '#campaigns' },
  { label: 'كيف نعمل', href: '#how' },
  { label: 'عن تشاركي', href: '#about' },
]

export const donateHref = '#campaigns'

// The strip above the navbar points to this campaign (id from campaigns.js)
export const featured = { id: 51, lead: 'الشتاء بدأ في غزة،', short: 'حملة الشتاء' }

// Quick amounts shown on every campaign card (USD)
export const amounts = [25, 50, 100]

export const stats = [
  { value: 11667, label: 'داعم شاركوا في صناعة الأثر' },
  { value: 100, label: 'حملة نشطة' },
  { value: 18, label: 'مشروعًا مكتملًا' },
  { value: 18, label: 'دولة نعمل بها' },
]

export const steps = [
  { title: 'دراسة الاحتياج', text: 'ندرس احتياجات المجتمعات المستهدفة قبل إطلاق أي مشروع.' },
  { title: 'إطلاق المشروع', text: 'نعرض فكرة المشروع وهدفه والفئات المستفيدة منه بوضوح.' },
  { title: 'التنفيذ مع شركاء معتمدين', text: 'ننفّذ مباشرة أو مع شركاء تنفيذ معتمدين، ونشرف على كل مرحلة.' },
  { title: 'التوثيق ومشاركة النتائج', text: 'نوثّق مراحل التنفيذ ونتائجها ونشاركها معك أولًا بأول.' },
]

export const entities = [
  { name: 'TASHARUKY GLOBAL FOUNDATION INC.', place: 'ولاية وايومنغ، الولايات المتحدة الأمريكية' },
  { name: 'TASHARUKY GLOBAL FOUNDATION LTD', place: 'إنجلترا وويلز، المملكة المتحدة' },
]

export const footerLinks = [
  {
    title: 'تشاركي',
    links: [
      { label: 'عن تشاركي', href: '#about' },
      { label: 'كيف نعمل', href: '#how' },
      { label: 'الحملات', href: '#campaigns' },
    ],
  },
  {
    title: 'السياسات',
    links: [
      { label: 'سياسة الخصوصية', href: '#' },
      { label: 'شروط الاستخدام', href: '#' },
      { label: 'سياسة استرداد الأموال', href: '#' },
    ],
  },
  {
    title: 'تواصل',
    links: [
      { label: 'info@tasharuky.com', href: 'mailto:info@tasharuky.com' },
      { label: 'تواصل للشراكات', href: '#' },
    ],
  },
]
