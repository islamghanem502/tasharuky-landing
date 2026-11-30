// Everything here stays inside this page: no links to the live site.
// Replace '#' with real URLs when the pages exist.

export const nav = [
  { label: 'الحملات', href: '#campaigns' },
  { label: 'كيف نعمل', href: '#how' },
  { label: 'عن تشاركي', href: '#about' },
]

export const donateHref = '#campaigns'
export const sponsorHref = '#campaign-66' // the orphan sponsorship campaign

// label: under the number. text: one line on what it means (the numbers section).
export const stats = [
  { value: 11667, label: 'داعم شاركوا في صناعة الأثر', text: 'أفراد ومؤسسات ساهموا معنا في حملات ذات أثر حقيقي.' },
  { value: 100, label: 'حملة نشطة', text: 'حملات إنسانية وتنموية مصممة لأثر مستدام.' },
  { value: 18, label: 'مشروعًا مكتملًا', text: 'مشاريع وصلت لهدفها، ونُفّذت ووُثّقت نتائجها.' },
  { value: 27, label: 'دولة وصلتها حملاتنا', text: 'نوسّع أثر العطاء ليصل لمجتمعات حول العالم.' }, // = countries.length
]

export const steps = [
  { title: 'دراسة الاحتياج', text: 'ندرس احتياجات المجتمعات المستهدفة قبل إطلاق أي مشروع.' },
  { title: 'إطلاق المشروع', text: 'نعرض فكرة المشروع وهدفه والفئات المستفيدة منه بوضوح.' },
  { title: 'التنفيذ مع شركاء معتمدين', text: 'ننفّذ مباشرة أو مع شركاء تنفيذ معتمدين، ونشرف على كل مرحلة.' },
  { title: 'التوثيق ومشاركة النتائج', text: 'نوثّق مراحل التنفيذ ونتائجها ونشاركها معك أولًا بأول.' },
]

// Two reasons to trust us (the about section)
export const aboutPoints = [
  { title: 'فرصة للمشاركة وصناعة الأثر', text: 'نعرض فكرة كل مشروع وهدفه والفئات المستفيدة منه، لتشارك في أثر تراه بعينك.' },
  { title: 'ثقة تُبنى بالشفافية والمتابعة', text: 'نتابع كل مرحلة من التنفيذ، ونشاركك النتائج أولًا بأول.' },
]

// Countries our campaigns reached, counted from the campaign pages on tasharuky.com (Nov 2026).
// code: two-letter country code (the map in src/sections/About/worldMap.js uses it)
export const countries = [
  { code: 'ps', name: 'فلسطين', campaigns: 65 },
  { code: 'ye', name: 'اليمن', campaigns: 7 },
  { code: 'sd', name: 'السودان', campaigns: 6 },
  { code: 'id', name: 'إندونيسيا', campaigns: 3 },
  { code: 'ma', name: 'المغرب', campaigns: 2 },
  { code: 'bd', name: 'بنغلاديش', campaigns: 2 },
  { code: 'td', name: 'تشاد', campaigns: 2 },
  { code: 'tr', name: 'تركيا', campaigns: 2 },
  { code: 'so', name: 'الصومال', campaigns: 2 },
  { code: 'tz', name: 'تنزانيا', campaigns: 2 },
  { code: 'et', name: 'إثيوبيا', campaigns: 2 },
  { code: 'ly', name: 'ليبيا', campaigns: 1 },
  { code: 'jo', name: 'الأردن', campaigns: 1 },
  { code: 'mr', name: 'موريتانيا', campaigns: 1 },
  { code: 'ml', name: 'مالي', campaigns: 1 },
  { code: 'gh', name: 'غانا', campaigns: 1 },
  { code: 'ca', name: 'كندا', campaigns: 1 },
  { code: 'ng', name: 'نيجيريا', campaigns: 1 },
  { code: 'ne', name: 'النيجر', campaigns: 1 },
  { code: 'lb', name: 'لبنان', campaigns: 1 },
  { code: 'ke', name: 'كينيا', campaigns: 1 },
  { code: 'mz', name: 'موزمبيق', campaigns: 1 },
  { code: 'mg', name: 'مدغشقر', campaigns: 1 },
  { code: 'dj', name: 'جيبوتي', campaigns: 1 },
  { code: 'km', name: 'جزر القمر', campaigns: 1 },
  { code: 'er', name: 'إريتريا', campaigns: 1 },
  { code: 'ug', name: 'أوغندا', campaigns: 1 },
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
