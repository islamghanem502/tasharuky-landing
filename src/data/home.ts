import type { HomeContent } from '@/types/content'

// Home page content. Texts are from gaythalkhayre.org; swap for the API later.
export const home: HomeContent = {
  hero: {
    tag: 'شمال غزة · بيت لاهيا',
    lead: 'قطرة منك',
    accent: 'غيث لهم',
    text: 'جمعية غيث الخير، من بيت لاهيا في شمال غزة. نحوّل تبرعك إلى ماءٍ نقي وسلالِ غذاء ومساعدةٍ نقدية تصل إلى الأسر، ونُريك أين وصلت.',
    // mock: real field photos for now, captions to be confirmed by the team
    slides: [
      { src: '/images/field/team-overlook.webp', alt: 'اثنان من فريق غيث الخير يطلّان على شارع مدمّر في بيت لاهيا', caption: 'جولة الفريق في أحياء بيت لاهيا' },
      { src: '/images/field/water-truck.webp', alt: 'فريق الجمعية يعبّئ المياه من صهريج بين البيوت المهدّمة', caption: 'سقيا الماء من الصهريج إلى الأسر' },
      { src: '/images/field/team-walk.webp', alt: 'ثلاثة من فريق غيث الخير يحملون وجبات بين الخيام', caption: 'وجبات تُحمل إلى الخيام' },
      { src: '/images/field/child-gift.webp', alt: 'متطوع من غيث الخير يجلس مع طفل ويعطيه هدية', caption: 'لحظة مع طفل من الأسر المستفيدة' },
    ],
    donateLabel: 'تبرّع الآن',
    track: { label: 'تابع أين يصل تبرعك', href: '#track' },
  },

  // mock: placeholder figures until the team sends the real ones
  impact: {
    title: 'ما وصل من خيركم',
    note: 'منذ 2023 في شمال غزة',
    stats: [
      { value: 1250, label: 'أسرة وصلها الدعم' },
      { value: 18000, label: 'جالون ماء نقي' },
      { value: 2400, label: 'سلة غذائية' },
      { value: 950, label: 'سلة خضار طازجة' },
    ],
  },

  hadith: {
    narrator: 'عن أبي هريرة رضي الله عنه',
    text: 'قال رسول الله ﷺ: مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا، وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ',
    highlight: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ',
    source: 'أخرجه مسلم (2588)',
  },

  about: {
    text: 'تقدم غيث الخير خدمات الإغاثة والتنمية لجميع شرائح المجتمع في قطاع غزة، مع التركيز على تلبية احتياجات الفئات المهمشة والمستضعفة، في المجالات الإغاثية والتنموية والصحية والنفسية والاجتماعية والتعليمية والثقافية. هدفنا النهائي مجتمع فلسطيني قادر ومتمكن.',
    vision: 'أن نصبح جمعية خيرية رائدة ومتميزة في فلسطين، باستخدام معايير الجودة الشاملة لتحقيق أهدافنا بفاعلية.',
    area: 'شمال غزة، بيت لاهيا',
    since: 2023,
  },

  projects: {
    title: 'اختر أين يصل',
    accent: 'خيرك',
    text: 'أربعة مشاريع مستمرة في شمال غزة. تبرّع لمشروع بعينه، ونُريك ما وصل منه.',
    items: [
      {
        id: 'water',
        title: 'سقيا الماء',
        summary: 'نوزّع جالونات المياه النقية، ونركّب خزانات المياه، وندعم الأسر التي لا تستطيع تأمين حاجتها من الماء.',
        image: '/images/field/water-fill.webp',
        goals: ['توفير مياه نظيفة وآمنة للأسر الفقيرة', 'تقليل المخاطر الصحية الناتجة عن المياه الملوثة', 'رفع الوعي بالنظافة الصحية المرتبطة بالمياه'],
        virtue: { text: 'أفضل الصدقة سقي الماء', source: 'رواه أحمد وأبو داود' },
        status: 'ongoing',
        icon: 'water',
        funding: { raised: 6200, target: 10000 }, // mock
        gift: { amount: 10, gives: 'تملأ 20 جالون ماء نقي' }, // mock
        donateHref: '#donate', // TODO: project payment link
      },
      {
        id: 'food',
        title: 'السلة الغذائية',
        summary: 'سلال غذائية متكاملة فيها الأرز والزيت والسكر والحبوب والمعلبات، تكفي الأسرة لعدة أيام.',
        image: '/images/projects/food.webp',
        goals: ['دعم الأسر الفقيرة بالغذاء اللازم لحياة كريمة', 'التخفيف من معاناة العائلات', 'تعزيز روح التكافل والتراحم'],
        virtue: { text: 'أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ', source: 'سورة البلد، 14' },
        status: 'ongoing',
        icon: 'food',
        funding: { raised: 8400, target: 15000 }, // mock
        gift: { amount: 40, gives: 'سلة غذائية تكفي أسرة أسبوعًا' }, // mock
        donateHref: '#donate', // TODO: project payment link
      },
      {
        id: 'vegetables',
        title: 'سلة الخضار',
        summary: 'طرود خضار طازجة وموسمية توزَّع على الأسر بانتظام، نشتريها من المزارعين المحليين.',
        image: '/images/projects/vegetables.webp',
        goals: ['توفير خضروات طازجة وصحية للأسر المحتاجة', 'دعم المزارعين المحليين بالشراء منهم', 'تعزيز الأمن الغذائي والتغذية في القطاع'],
        virtue: { text: 'يا ابن آدم، أَنفِق يُنفَق عليك', source: 'رواه مسلم' },
        status: 'ongoing',
        icon: 'veg',
        funding: { raised: 2100, target: 6000 }, // mock
        gift: { amount: 15, gives: 'سلة خضار طازجة لأسرة' }, // mock
        donateHref: '#donate', // TODO: project payment link
      },
      {
        id: 'cash',
        title: 'المساعدات النقدية',
        summary: 'مبالغ نقدية مباشرة للأسر الأشد احتياجًا، تصرفها على أولوياتها من طعام ودواء وإيجار.',
        image: '/images/projects/cash.webp',
        goals: ['تخفيف الأعباء المالية عن الأسر المحتاجة', 'تمكين العائلات من استخدام المساعدة حسب حاجتها', 'الاستجابة السريعة للحالات الطارئة'],
        virtue: { text: 'ما نقص مالٌ من صدقة', source: 'رواه مسلم' },
        status: 'ongoing',
        icon: 'cash',
        funding: { raised: 3900, target: 12000 }, // mock
        gift: { amount: 50, gives: 'مساعدة عاجلة لأسرة' }, // mock
        donateHref: '#donate', // TODO: project payment link
      },
    ],
  },

  // mock: the tracking flow and every entry below need confirming
  track: {
    title: 'تابع أين',
    accent: 'وصل تبرعك',
    text: 'لكل تبرع رقم متابعة يصلك على واتساب. نخبرك بكل مرحلة يمر بها حتى يصل إلى الأسرة، ومعها صور التوزيع.',
    sample: {
      code: 'GK-2481',
      project: 'سقيا الماء',
      amount: 25,
      photo: { src: '/images/field/water-truck.webp', alt: 'توزيع الماء من الصهريج' },
      steps: [
        { label: 'استلمنا تبرعك', date: '12 نوفمبر', done: true },
        { label: 'اشترينا الماء من المحطة', date: '13 نوفمبر', note: '50 جالونًا', done: true },
        { label: 'وزّعناه على الأسر', date: '14 نوفمبر', note: '12 أسرة في بيت لاهيا', done: true },
        { label: 'نرسل لك صور التوزيع', date: '14 نوفمبر', done: false },
      ],
    },
    log: [
      { date: '8 ديسمبر', project: 'سقيا الماء', amount: '600 جالون', place: 'بيت لاهيا' },
      { date: '6 ديسمبر', project: 'السلة الغذائية', amount: '85 سلة', place: 'جباليا' },
      { date: '3 ديسمبر', project: 'سلة الخضار', amount: '120 سلة', place: 'بيت لاهيا' },
      { date: '1 ديسمبر', project: 'المساعدات النقدية', amount: '40 أسرة', place: 'شمال غزة' },
    ],
  },

  goals: [
    { id: 'support', title: 'الدعم', text: 'نمد يد العون للأيتام والأسر المتعففة، لنعزز فيهم الكرامة ونكفل لهم حياة كريمة.' },
    { id: 'health', title: 'الرعاية الصحية', text: 'نسهم في تأهيل ورعاية ذوي الإعاقة، ليكونوا جزءًا فاعلًا في المجتمع.' },
    { id: 'empower', title: 'التمكين', text: 'نمكّن النساء والأطفال من تحقيق ذواتهم، ونفتح أمامهم أبواب الأمل والاعتماد على النفس.' },
    { id: 'education', title: 'التعليم', text: 'نعزز مسيرة التعليم ونبني الوعي الثقافي، لنطلق طاقات الأجيال نحو مستقبل مشرق.' },
  ],

  field: [
    { src: '/images/field/team-walk.webp', alt: 'فريق الجمعية يحمل المساعدات بين الخيام' },
    { src: '/images/field/water-truck.webp', alt: 'توزيع مياه الشرب من صهريج بين الركام' },
    { src: '/images/field/child-gift.webp', alt: 'متطوع يقدّم هدية لطفل' },
    { src: '/images/field/team-ruins.webp', alt: 'فريق الجمعية بين البيوت المهدمة' },
    { src: '/images/field/aid-ruins.webp', alt: 'متطوعان يحملان المساعدات بين الأنقاض' },
    { src: '/images/field/team-rubble.webp', alt: 'متطوع يتفقد حيًا مهدمًا' },
    { src: '/images/field/parcels-shelf.webp', alt: 'تجهيز الطرود الغذائية' },
    { src: '/images/field/water-fill.webp', alt: 'تعبئة المياه للأسر' },
  ],

  partners: [
    { name: 'الرباط الوطني لنصرة الشعب الفلسطيني', logo: '/images/partners/ribat.webp' },
    { name: 'كاف الإنسانية', logo: '/images/partners/kaf.webp' }, // TODO: larger logo
  ],
}
