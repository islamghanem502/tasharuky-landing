import type { HomeContent } from '@/types/content'

// Home page content, Arabic. Written from the brand guide (name and logo philosophy): to confirm with the organization.
export const home: HomeContent = {
  hero: {
    text: 'نتجاوز تقديم المساعدات والاستجابة للاحتياجات الآنية، نحو إحداث تغيير حقيقي ومستدام في حياة الإنسان.',
    primary: { label: 'اترك أثرك', href: '#campaigns' },
    secondary: { label: 'تعرّف على قيمنا', href: '#values' },
    // generated pictures, one per value of the guide: replace with the organization's own photos when they have them
    photos: [
      { id: 'dignity', src: '/images/hero/dignity.webp', alt: 'جدّ وحفيدته يبتسمان ورأساهما متلاصقان' },
      { id: 'mercy', src: '/images/hero/mercy.webp', alt: 'يد مسنّة تحتضن يد طفلة تنظر إلى أعلى مبتسمة' },
      { id: 'growth', src: '/images/hero/growth.webp', alt: 'أم وابنها يزرعان شتلة زيتون' },
    ],
  },
  // Trial data: campaigns, sums and photos of the earlier project (archive/gayth-alkhayre), to test the cards.
  // Replace all of it, and drop `note`, when the organization sends its own.
  campaigns: {
    lead: 'حملاتنا',
    title: 'كل حملة بصمة،',
    accent: 'تكتمل بكم',
    text: 'مع كل مساهمة يقترب خط جديد من الاكتمال، حتى تكتمل البصمة ويصل أثرها إلى الإنسان.',
    list: [
      {
        id: 'water',
        category: 'سقيا الماء',
        title: 'سقيا الخير للعائلات النازحة في مراكز الإيواء والخيام',
        text: 'مياه شرب نقية تصل بالشاحنات إلى العائلات النازحة في مراكز الإيواء والخيام.',
        photo: { src: '/images/campaigns/water.webp', alt: 'رجل يملأ عبوات الماء بين العائلات' },
        raised: 1930,
        target: 10000,
        donors: 17,
      },
      {
        id: 'food',
        category: 'سلال غذائية',
        title: 'مشروع سلة الخير للأسر المحتاجة في قطاع غزة',
        text: 'سلال غذائية متكاملة تصل إلى الأسر المحتاجة والمتعففة في قطاع غزة.',
        photo: { src: '/images/campaigns/food.webp', alt: 'تجهيز سلال غذائية من زيت ومعلبات وحليب' },
        raised: 9650.12,
        target: 15000,
        donors: 84,
      },
      {
        id: 'clothing',
        category: 'كسوة الشتاء',
        title: 'كسوة شتوية لـ 1000 طفل من أهل العزة',
        text: 'كسوة شتوية تُدفئ أطفال الخيام وتدخل الفرحة إلى قلوب أسرهم.',
        photo: { src: '/images/campaigns/clothing.webp', alt: 'معطف شتوي أحمر لطفل' },
        raised: 0,
        target: 50000,
        donors: 0,
      },
      {
        id: 'winter',
        category: 'معونة الشتاء',
        title: 'الدفعة الثانية من مشروع معونة الشتاء',
        text: 'خيام وشوادر وفراش وأغطية شتوية تحمي الأسر النازحة من قسوة البرد والأمطار.',
        photo: { src: '/images/campaigns/winter.webp', alt: 'أغطية وفراش أمام خيمة' },
        raised: 35015.45,
        target: 60000,
        donors: 234,
      },
      {
        id: 'school',
        category: 'التعليم',
        title: 'مشروع الحقيبة والقرطاسية للأطفال النازحين في قطاع غزة',
        text: 'حقائب مدرسية متكاملة بأدواتها تعين الأطفال النازحين على مواصلة تعليمهم.',
        photo: { src: '/images/campaigns/school.webp', alt: 'أيدي تلميذات يكتبن في دفاترهن' },
        raised: 5419.94,
        target: 10000,
        donors: 55,
      },
    ],
    note: 'الحملات والأرقام والصور هنا تجريبية، لعرض التصميم فقط.',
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
      src: '/images/about/print-journey.webp',
      alt: 'بصمة الشعار أرضًا يعيش عليها الناس: متطوع يحتضن طفلة، وأب وابنه عند مجرى الماء، والطفلة تتقاسم الرغيف مع جدها وأمها ثم تقفز بحقيبتها إلى المدرسة، وفي الأعلى شابة متطوعة تمد يدها لطفل أمام بيت مضيء',
    },
    cta: { label: 'تبرع الآن', href: '#campaigns' },
  },
  // TODO: confirm the four fields with the organization. The pictures are for trying the design
  fields: {
    lead: 'مجالات عملنا',
    title: 'حيث تكون الحاجة،',
    accent: 'يكون الأثر',
    text: 'نقف مع الأسر في أربعة مجالات، من لقمة اليوم إلى دفء الشتاء.',
    cta: { label: 'تبرع الآن', href: '#campaigns' },
    list: [
      {
        id: 'food',
        title: 'الأمن الغذائي',
        text: 'سلال غذائية ولحوم ووجبات جاهزة',
        photo: { src: '/images/fields/food.webp', alt: 'مسنّة تمسك بيد متطوع يسلّمها كيس خبز وخضار، وتنظر إليه بعينين دامعتين' },
      },
      {
        id: 'relief',
        title: 'الإغاثة العاجلة',
        text: 'مواد أساسية ودعم فوري وقت الأزمات',
        photo: { src: '/images/fields/relief.webp', alt: 'متطوع يحمل طفلة ملفوفة ببطانية، ورأسها على كتفه' },
      },
      {
        id: 'family',
        title: 'دعم الأسرة',
        text: 'سند للنساء والأطفال وكبار السن',
        photo: { src: '/images/fields/family.webp', alt: 'جدّ وحفيدته متلاصقا الرأسين يبتسمان' },
      },
      {
        id: 'seasonal',
        title: 'البرامج الموسمية',
        text: 'رمضان والعيد والأضاحي ودفء الشتاء',
        photo: { src: '/images/fields/seasonal.webp', alt: 'معطف شتوي أحمر لطفل' },
      },
    ],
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
