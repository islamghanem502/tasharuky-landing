import type { HomeContent } from '@/types/content'

// Home page content, Arabic. Written from the brand guide (name and logo philosophy): to confirm with the organization.
export const home: HomeContent = {
  hero: {
    text: 'نتجاوز تقديم المساعدات والاستجابة للاحتياجات الآنية، نحو إحداث تغيير حقيقي ومستدام في حياة الإنسان.',
    primary: { label: 'تعرّف على قيمنا', href: '#values' },
    secondary: { label: 'معنى الاسم', href: '#name' },
    // generated pictures, one per value of the guide: replace with the organization's own photos when they have them
    photos: [
      { id: 'dignity', src: '/images/hero/dignity.webp', alt: 'جدّ وحفيدته يبتسمان ورأساهما متلاصقان' },
      { id: 'mercy', src: '/images/hero/mercy.webp', alt: 'يد مسنّة تحتضن يد طفلة تنظر إلى أعلى مبتسمة' },
      { id: 'growth', src: '/images/hero/growth.webp', alt: 'أم وابنها يزرعان شتلة زيتون' },
    ],
  },
  // Trial campaigns, sums and photos, to show the design: replace all of it, and drop `note`, when the organization sends its own
  campaigns: {
    lead: 'حملاتنا',
    title: 'كل حملة بصمة،',
    accent: 'تكتمل بكم',
    text: 'مع كل مساهمة يقترب خط جديد من الاكتمال، حتى تكتمل البصمة ويصل أثرها إلى الإنسان.',
    list: [
      {
        id: 'family',
        tone: 'crimson',
        category: 'كفالة الأسر',
        title: 'بيتٌ يجمعهم',
        text: 'كفالة شهرية لأسر فقدت معيلها، تصون كرامتها وتبقيها معًا.',
        photo: { src: '/images/hero/dignity.webp', alt: 'جدّ وحفيدته يبتسمان', at: '50% 42%' },
        raised: 18400,
        target: 25000,
      },
      {
        id: 'care',
        tone: 'blue',
        category: 'الرعاية الصحية',
        title: 'يدٌ تمسك بيد',
        text: 'علاج ودواء لأطفال وكبار سنّ لا تملك أسرهم ثمنه.',
        photo: { src: '/images/hero/mercy.webp', alt: 'يد مسنّة تحتضن يد طفلة', at: '50% 88%' },
        raised: 9300,
        target: 20000,
      },
      {
        id: 'seedling',
        tone: 'gold',
        category: 'سبل العيش',
        title: 'شتلةٌ وحياة',
        text: 'شتلات وأدوات زراعة لأسر تعيش من خير أرضها.',
        photo: { src: '/images/hero/growth.webp', alt: 'أم وابنها يزرعان شتلة زيتون', at: '50% 45%' },
        raised: 3250,
        target: 15000,
      },
    ],
    note: 'الحملات والأرقام والصور هنا تجريبية، لعرض التصميم فقط.',
  },
  name: {
    lead: 'معنى الاسم',
    title: 'ثلاث كلمات،',
    accent: 'وعدٌ واحد',
    text: 'لم نختر اسمنا ليُعرّف بنا فقط. كل كلمة فيه التزام نُسأل عنه.',
    words: [
      { id: 'impact', tone: 'gold', word: 'أثر', text: 'النتائج الملموسة والتحوّل الإيجابي الذي يسعى العمل الإنساني إلى تحقيقه.' },
      { id: 'humanity', tone: 'blue', word: 'الإنسانية', text: 'منظومة القيم والأخلاق التي نستند إليها، وفي مقدّمتها الكرامة والرحمة والتكافل.' },
      { id: 'organization', tone: 'crimson', word: 'منظمة', text: 'الإطار المؤسسي الذي يحوّل القيم إلى تدخلات مهنية ومنظّمة، قابلة للقياس والاستدامة.' },
    ],
    promise: 'أن يكون الإنسان محور العمل، وأن يكون الأثر معيار نجاحه.',
  },
  values: {
    lead: 'قيمنا',
    title: 'سبعة خطوط',
    accent: 'في بصمة واحدة',
    text: 'لا تتكرر بصمة بين إنسانين. لذلك اخترناها رمزًا للكرامة الإنسانية، وفي كل خط منها قيمة نعمل بها.',
    list: [
      { id: 'dignity', title: 'الكرامة', text: 'نقدّم العون بما يصون كرامة الإنسان قبل أي شيء آخر.' },
      { id: 'mercy', title: 'الرحمة', text: 'نرى الإنسان قبل أن نرى حاجته.' },
      { id: 'solidarity', title: 'التكافل', text: 'يحمل بعضنا عن بعض، فيخفّ الحمل على الجميع.' },
      { id: 'professionalism', title: 'المهنية', text: 'نحوّل النوايا الطيبة إلى عمل منظّم بخطوات واضحة.' },
      { id: 'integration', title: 'التكامل', text: 'نجمع الجهود، فما يكتمل معًا أكبر مما يُنجز منفردًا.' },
      { id: 'measurement', title: 'القياس', text: 'الأثر معيار نجاحنا، لذلك نقيسه ولا نكتفي بوصفه.' },
      { id: 'sustainability', title: 'الاستدامة', text: 'نبحث عن التغيير الذي يبقى بعد أن ينتهي التدخل.' },
    ],
  },
  journey: {
    lead: 'رحلة الأثر',
    title: 'من الإحسان',
    accent: 'إلى الإنسان',
    text: 'يبدأ الأثر صغيرًا، ويكبر مع كل خطوة.',
    steps: [
      { id: 'kindness', title: 'الإحسان', text: 'قيمة نؤمن بها ونية صادقة نبدأ منها.' },
      { id: 'action', title: 'التدخل', text: 'عمل مهني منظّم يستجيب لاحتياج حقيقي.' },
      { id: 'proof', title: 'النتيجة', text: 'تحوّل ملموس نراه ونقيسه.' },
      { id: 'human', title: 'الإنسان', text: 'تغيير مستدام يعيشه في حياته.' },
    ],
  },
}
