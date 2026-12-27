import type { HomeContent } from '@/types/content'

// Home page content, Arabic. Written from the brand guide (name and logo philosophy): to confirm with the organization.
export const home: HomeContent = {
  hero: {
    text: 'نتجاوز تقديم المساعدات والاستجابة للاحتياجات الآنية، نحو إحداث تغيير حقيقي ومستدام في حياة الإنسان.',
    primary: { label: 'اترك أثرك', href: '#campaigns' },
    secondary: { label: 'تعرّف علينا', href: '#about' },
    // generated pictures, one per value of the guide: replace with the organization's own photos when they have them
    photos: [
      { id: 'dignity', src: '/images/hero/dignity.webp', alt: 'جدّ وحفيدته يبتسمان ورأساهما متلاصقان' },
      { id: 'mercy', src: '/images/hero/mercy.webp', alt: 'يد مسنّة تحتضن يد طفلة تنظر إلى أعلى مبتسمة' },
      { id: 'growth', src: '/images/hero/growth.webp', alt: 'أم وابنها يزرعان شتلة زيتون' },
    ],
  },
  // the list is in campaigns.ts
  campaigns: {
    lead: 'حملاتنا',
    title: 'كل حملة بصمة،',
    accent: 'تكتمل بكم',
    text: 'مع كل مساهمة يقترب خط جديد من الاكتمال، حتى تكتمل البصمة ويصل أثرها إلى الإنسان.',
  },
  // The words are ours, close to the guide and to the site we take to be theirs: to confirm with the organization.
  about: {
    lead: 'من نحن',
    title: 'الإنسان محور العمل،',
    accent: 'والأثر معيار نجاحه',
    text: 'أثر الإنسانية منظمة غير ربحية، تصل بالعون إلى الأسر المحتاجة والأيتام والنازحين، بعمل مهني منظّم يحفظ كرامتهم.',
    // their vision and mission, shortened. TODO: confirm the wording with the organization
    points: [
      { id: 'vision', title: 'رؤيتنا', text: 'استجابة إنسانية شاملة تحمي كرامة الإنسان، وتعزز صموده، وتساهم في بناء مجتمع أكثر عدلًا وأمانًا.' },
      { id: 'mission', title: 'رسالتنا', text: 'تدخلات إنسانية تنطلق من الاحتياج الحقيقي، وتضمن وصول المساعدات إلى مستحقيها.' },
    ],
    // generated picture, not a photo of their work
    photo: {
      src: '/images/about/print-land.webp',
      alt: 'بصمة الشعار أرضًا قرمزية عليها ناس: أب يضمّ طفلته في بطانية وبجانبهما سلة خبز، ورجل يملأ جركن ماء وطفل يشرب، ومتطوع بجانب أم ورضيعها أمام خيمة، وأب يحمل حقيبة ظهر ويمسك بيد ابنته نحو بيت مضيء تنتظرهما أم على بابه، وجدّ وحفيده يزرعان زيتونة',
    },
    cta: { label: 'اترك أثرك', href: '#campaigns' },
  },
  // TODO: confirm the four fields with the organization.
  fields: {
    lead: 'مجالات عملنا',
    title: 'حيث تكون الحاجة،',
    accent: 'يكون الأثر',
    text: 'نقف مع الأسر في أربعة مجالات، من لقمة اليوم إلى دفء الشتاء.',
    cta: { label: 'اترك أثرك', href: '#campaigns' },
    list: [
      {
        id: 'food',
        title: 'الأمن الغذائي',
        text: 'سلال غذائية ولحوم ووجبات جاهزة',
      },
      {
        id: 'relief',
        title: 'الإغاثة العاجلة',
        text: 'مواد أساسية ودعم فوري وقت الأزمات',
      },
      {
        id: 'family',
        title: 'دعم الأسرة',
        text: 'سند للنساء والأطفال وكبار السن',
      },
      {
        id: 'seasonal',
        title: 'البرامج الموسمية',
        text: 'رمضان والعيد والأضاحي ودفء الشتاء',
      },
    ],
  },
  // To confirm with the organization: each line is a commitment
  promise: {
    lead: 'وعدنا لك',
    title: 'قبل أن تترك أثرك،',
    accent: 'هذا وعدنا',
    text: 'ثلاثة التزامات نبدأ بها من اليوم الأول، في كل حملة وكل مساهمة.',
    list: [
      { id: 'need', title: 'نبدأ من الحاجة', text: 'نذهب إلى الأشد حاجة أولًا، لا إلى الأسهل وصولًا.' },
      { id: 'dignity', title: 'نوصل بكرامة', text: 'يصل العون إلى مستحقيه بما يحفظ كرامتهم.' },
      { id: 'impact', title: 'نقيس الأثر', text: 'نتابع ما تغيّر في حياة الناس، ونخبرك به.' },
    ],
    // generated pictures, not photos of their work: replace with the organization's own
    photos: [
      { src: '/images/promise/food.webp', alt: 'متطوعة بسترة أثر تسلّم أبًا سلة غذائية، وطفلته تضحك وفي يديها رغيف' },
      { src: '/images/promise/coat.webp', alt: 'يدان تزرّران معطفًا أصفر جديدًا لطفل مبتسم، وجدّته خلفه تنظر إليه' },
    ],
  },
  // our words, to confirm with the organization
  call: {
    title: ['نقطة منك،', 'ويكتمل الأثر'],
    text: 'اختر حملة، واترك أثرًا في حياة إنسان.',
    cta: { label: 'اترك أثرك', href: '#campaigns' },
  },
}
