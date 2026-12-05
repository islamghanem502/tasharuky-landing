// Site content: navigation, figures, steps and footer links. '#' marks pages not built yet.

// `to`: page or home section (/#id). `section`: home section that marks the link active.
export const nav = [
  { label: 'المشاريع', to: '/projects', section: 'projects' },
  { label: 'كيف نعمل', to: '/#how', section: 'how' },
  { label: 'عن تشاركي', to: '/#about', section: 'about' },
]

export const donateHref = '#projects'
export const sponsorHref = '#project-66' // orphan sponsorship project

// Impact figures (stats section and hero).
export const stats = [
  { value: 11667, label: 'داعم شاركوا في صناعة الأثر', text: 'أفراد ومؤسسات ساهموا معنا في مشاريع ذات أثر حقيقي.' },
  { value: 100, label: 'مشروع نشط', text: 'مشاريع إنسانية وتنموية مصممة لأثر مستدام.' },
  { value: 18, label: 'مشروعًا مكتملًا', text: 'مشاريع وصلت لهدفها، ونُفّذت ووُثّقت نتائجها.' },
  { value: 18, label: 'دولة نعمل بها', text: 'نوسّع أثر العطاء ليصل لمجتمعات حول العالم.' },
]

// How it works.
export const steps = [
  { title: 'دراسة الاحتياج', text: 'ندرس احتياجات المجتمعات المستهدفة قبل إطلاق أي مشروع.' },
  { title: 'إطلاق المشروع', text: 'نعرض فكرة المشروع وهدفه والفئات المستفيدة منه بوضوح.' },
  { title: 'التنفيذ مع شركاء معتمدين', text: 'ننفّذ مباشرة أو مع شركاء تنفيذ معتمدين، ونشرف على كل مرحلة.' },
  { title: 'التوثيق ومشاركة النتائج', text: 'نوثّق مراحل التنفيذ ونتائجها ونشاركها معك أولًا بأول.' },
]

// About section points.
export const aboutPoints = [
  { title: 'فرصة للمشاركة وصناعة الأثر', text: 'نعرض فكرة كل مشروع وهدفه والفئات المستفيدة منه، لتشارك في أثر تراه بعينك.' },
  { title: 'ثقة تُبنى بالشفافية والمتابعة', text: 'نتابع كل مرحلة من التنفيذ، ونشاركك النتائج أولًا بأول.' },
]

// Registered non-profit entities.
export const entities = [
  { name: 'TASHARUKY GLOBAL FOUNDATION INC.', place: 'ولاية وايومنغ، الولايات المتحدة الأمريكية' },
  { name: 'TASHARUKY GLOBAL FOUNDATION LTD', place: 'إنجلترا وويلز، المملكة المتحدة' },
]

// Footer link groups.
export const footerLinks = [
  {
    title: 'تشاركي',
    links: [
      { label: 'عن تشاركي', href: '/#about' },
      { label: 'كيف نعمل', href: '/#how' },
      { label: 'كل المشاريع', href: '/projects' },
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
