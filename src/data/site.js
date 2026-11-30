// Everything here stays inside this page: no links to the live site.
// Replace '#' with real URLs when the pages exist.

// The navbar. `to` is where the link goes (a page, or a section of the home page as /#id);
// `section` is the home page section that marks it as the one you are on.
export const nav = [
  { label: 'المشاريع', to: '/projects', section: 'campaigns' },
  { label: 'كيف نعمل', to: '/#how', section: 'how' },
  { label: 'عن تشاركي', to: '/#about', section: 'about' },
]

export const donateHref = '#campaigns'
export const sponsorHref = '#campaign-66' // the orphan sponsorship campaign

// label: under the number. text: one line on what it means (the numbers section).
export const stats = [
  { value: 11667, label: 'داعم شاركوا في صناعة الأثر', text: 'أفراد ومؤسسات ساهموا معنا في مشاريع ذات أثر حقيقي.' },
  { value: 100, label: 'مشروع نشط', text: 'مشاريع إنسانية وتنموية مصممة لأثر مستدام.' },
  { value: 18, label: 'مشروعًا مكتملًا', text: 'مشاريع وصلت لهدفها، ونُفّذت ووُثّقت نتائجها.' },
  { value: 18, label: 'دولة نعمل بها', text: 'نوسّع أثر العطاء ليصل لمجتمعات حول العالم.' },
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

export const entities = [
  { name: 'TASHARUKY GLOBAL FOUNDATION INC.', place: 'ولاية وايومنغ، الولايات المتحدة الأمريكية' },
  { name: 'TASHARUKY GLOBAL FOUNDATION LTD', place: 'إنجلترا وويلز، المملكة المتحدة' },
]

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
