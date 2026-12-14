import type { HomeContent } from '@/types/content'

// Home page content, Arabic (mock until the API is ready)
export const home: HomeContent = {
  hero: {
    tag: 'قطرة منك، غيث لهم',
    lead: 'معًا نصل بخيرك',
    accent: 'إلى شمال غزة',
    text: 'ماءٌ نقي وسلالُ غذاء ومساعدةٌ نقدية تصل إلى الأسر في بيت لاهيا، ونُريك أين وصلت مساهمتك.',
    // captions to confirm with the team
    slides: [
      { src: '/images/field/child-gift.webp', alt: 'متطوع من غيث الخير يجلس مع طفل ويعطيه هدية', caption: 'لحظة مع طفل من الأسر المستفيدة', focus: '62% 55%' },
      {
        src: '/images/field/water-truck.webp',
        alt: 'فريق الجمعية يعبّئ المياه من صهريج بين البيوت المهدّمة',
        caption: 'سقيا الماء من الصهريج إلى الأسر',
        focus: '45% 45%',
      },
      { src: '/images/field/team-walk.webp', alt: 'ثلاثة من فريق غيث الخير يحملون وجبات بين الخيام', caption: 'وجبات تُحمل إلى الخيام', focus: '50% 50%' },
      {
        src: '/images/field/team-overlook.webp',
        alt: 'اثنان من فريق غيث الخير يطلّان على شارع مدمّر في بيت لاهيا',
        caption: 'جولة الفريق في أحياء بيت لاهيا',
        focus: '55% 50%',
      },
    ],
    backdrop: '/images/field/aid-ruins-backdrop.webp',
    donateLabel: 'ساهم الآن',
    secondary: { label: 'شاهد مشاريعنا', href: '#projects' },
  },

  impact: {
    title: 'شكرًا على ما حققناه معًا',
    note: 'منذ 2023 في شمال غزة',
    stats: [
      // mock totals
      { value: 1250, label: 'أسرة وصلها الدعم', icon: 'family' },
      { value: 18000, label: 'جالون ماء نقي', icon: 'water' },
      { value: 2400, label: 'سلة غذائية', icon: 'food' },
      { value: 950, label: 'سلة خضار طازجة', icon: 'veg' },
    ],
  },

  hadith: {
    narrator: 'عن أبي هريرة رضي الله عنه',
    text: 'قال رسول الله ﷺ: مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا، وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ',
    highlight: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ',
    source: 'أخرجه مسلم (2588)',
  },

  // from the live about page, shortened
  about: {
    title: 'عن',
    accent: 'غيث الخير',
    text: 'جمعية خيرية من بيت لاهيا، تقدّم الإغاثة والتنمية لأهل قطاع غزة وتخصّ الفئات الأشد حاجة، في الإغاثة والصحة والدعم النفسي والاجتماعي والتعليم. غايتنا مجتمع فلسطيني قادر ومتمكّن.',
    area: 'شمال غزة، بيت لاهيا',
    since: 2023,
    figures: [
      { value: 101507, label: 'مستفيد من خدماتنا', plus: true },
      { value: 78, label: 'مشروعًا خيريًا' },
    ],
    serves: {
      title: 'من نخدم؟',
      text: 'الأفراد والأسر في شمال قطاع غزة ممن يواجهون ضيقًا اقتصاديًا أو نزوحًا أو ظروفًا أخرى تتطلب العون، نسعى لتحسين حياتهم وتخفيف معاناتهم.',
    },
    // collage, background removed
    image: { src: '/images/about/olive-rubble.webp', alt: 'شجرة زيتون تنمو فوق بيت مهدّم، ومتطوع يحمل جالون ماء نحوه' },
  },

  projects: {
    title: 'اختر أين يصل',
    accent: 'خيرك',
    text: 'أربعة مشاريع مستمرة في شمال غزة. ساهم في المشروع الذي تختاره، ونُريك ما وصل منه.',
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
        funding: { raised: 8600, target: 10000, donors: 214 }, // mock
        gift: { amount: 10, gives: 'تملأ 20 جالون ماء نقي' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/projects/water', // TODO: details page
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
        funding: { raised: 8400, target: 15000, donors: 168 }, // mock
        gift: { amount: 40, gives: 'سلة غذائية تكفي أسرة أسبوعًا' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/projects/food', // TODO: details page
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
        funding: { raised: 2100, target: 6000, donors: 57 }, // mock
        gift: { amount: 15, gives: 'سلة خضار طازجة لأسرة' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/projects/vegetables', // TODO: details page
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
        funding: { raised: 2300, target: 12000, donors: 43 }, // mock
        gift: { amount: 50, gives: 'مساعدة عاجلة لأسرة' }, // mock
        donateHref: '#donate', // TODO: project payment link
        href: '/projects/cash', // TODO: details page
      },
    ],
  },

  vision: {
    text: 'أن نكون جمعية خيرية رائدة في فلسطين، نعمل بمعايير الجودة الشاملة ونُحدث فرقًا حقيقيًا في حياة المحتاجين.',
    goalsTitle: 'أهدافنا',
    goals: [
      { id: 'support', icon: 'support', title: 'الدعم', text: 'نمدّ يد العون للأيتام والأسر المتعففة، ونكفل لهم حياة كريمة.' },
      { id: 'health', icon: 'health', title: 'الرعاية الصحية', text: 'نرعى ذوي الإعاقة ونؤهّلهم ليكونوا جزءًا فاعلًا في المجتمع.' },
      { id: 'empower', icon: 'empower', title: 'التمكين', text: 'نمكّن النساء والأطفال، ونفتح لهم أبواب الأمل والاعتماد على النفس.' },
      { id: 'education', icon: 'education', title: 'التعليم', text: 'نعزّز التعليم والوعي الثقافي، لنُطلق طاقات الأجيال.' },
    ],
  },

  // steps to confirm with the team
  field: {
    tag: 'جولات الفريق · بيت لاهيا',
    title: 'من الميدان،',
    accent: 'هكذا تصل مساهمتك',
    text: 'صور حقيقية من جولات فريقنا، من حصر الاحتياج حتى باب الأسرة.',
    stops: [
      {
        src: '/images/field/team-rubble.webp',
        alt: 'متطوع من غيث الخير يتفقد حيًا مهدّمًا',
        title: 'نحصر الاحتياج',
        text: 'نزور الأحياء ونسجّل ما تحتاجه كل أسرة.',
      },
      {
        src: '/images/field/parcels-shelf.webp',
        alt: 'متطوعان يرتّبان الطرود الغذائية على الرفوف',
        title: 'نجهّز الطرود',
        text: 'نشتري من السوق المحلي ونرتّب السلال.',
      },
      {
        src: '/images/field/water-truck.webp',
        alt: 'فريق الجمعية يعبّئ المياه من صهريج بين البيوت المهدّمة',
        title: 'نعبّئ الماء',
        text: 'ماء نقي من الصهريج إلى جالونات الأسر.',
      },
      {
        src: '/images/field/aid-ruins.webp',
        alt: 'متطوعان يحملان المساعدات بين الأنقاض',
        title: 'نصل إليهم',
        text: 'نحملها بين الركام إلى البيت، ونوثّق التسليم.',
      },
    ],
    follow: { label: 'تابع جولاتنا اليومية', on: ['facebook', 'instagram', 'telegram'] },
  },

  partners: {
    title: 'شركاؤنا في الخير',
    items: [
      { name: 'الرباط الوطني لنصرة الشعب الفلسطيني', logo: '/images/partners/ribat.webp', place: 'موريتانيا' },
      { name: 'كاف الإنسانية', logo: '/images/partners/kaf.webp', place: 'جمعية الإصلاح · البحرين', href: 'https://kaaf.bh' }, // TODO: larger logo
    ],
    invite: { text: 'تمثّل جهة وتودّ أن تشاركنا الخير؟', link: { label: 'تواصل معنا', href: '#contact' } },
  },

  // mock goal and totals, to confirm with the team
  nextGoal: {
    lead: 'ساعدنا في الهدف القادم',
    title: 'سلال رمضان',
    accent: 'لـ 500 أسرة',
    text: 'نجهّز قبل رمضان سلة غذائية لكل أسرة من الأسر الأشد حاجة في بيت لاهيا. ساهم بما تستطيع، فقطرة منك غيثٌ لهم.',
    image: { src: '/images/goal/child-gift.webp', alt: 'متطوع من غيث الخير يجلس مع طفل ويعطيه هدية' },
    funding: { raised: 6400, target: 20000 },
    perFamily: 40, // one basket
    familiesLabel: 'أسر ضمنّا سلّتها',
    donateLabel: 'ساهم في الهدف',
    donateHref: '#donate', // TODO: goal payment link
    secondary: { label: 'تصفّح مشاريعنا', href: '#projects' },
  },
}
