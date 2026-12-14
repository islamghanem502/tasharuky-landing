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
    secondary: { label: 'تصفح الحملات', href: '#campaigns' },
  },

  // real totals: the site's counters and the giving platform
  impact: {
    title: 'شكرًا على ما حققناه معًا',
    note: 'وراء كل رقم أسرة',
    stats: [
      { value: 101507, label: 'مستفيد من خدماتنا', icon: 'people', plus: true },
      { value: 78, label: 'مشروعًا خيريًا', icon: 'parcel' },
      { value: 222942, label: 'تبرعات قدّمتموها لنا', icon: 'cash', money: true },
    ],
  },

  // verse said when a gift is given (Al-Baqarah 127)
  dua: {
    label: 'دعاؤنا مع كل مساهمة',
    text: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
    source: 'سورة البقرة، الآية 127',
  },

  // from the live about page, shortened
  about: {
    title: 'عن',
    accent: 'غيث الخير',
    text: 'جمعية خيرية من بيت لاهيا، تقدّم الإغاثة والتنمية لأهل قطاع غزة وتخصّ الفئات الأشد حاجة، في الإغاثة والصحة والدعم النفسي والاجتماعي والتعليم. غايتنا مجتمع فلسطيني قادر ومتمكّن.',
    area: 'شمال غزة، بيت لاهيا',
    since: 2023,
    serves: {
      title: 'من نخدم؟',
      text: 'الأفراد والأسر في شمال قطاع غزة ممن يواجهون ضيقًا اقتصاديًا أو نزوحًا أو ظروفًا أخرى تتطلب العون، نسعى لتحسين حياتهم وتخفيف معاناتهم.',
    },
    // collage, background removed
    image: { src: '/images/about/olive-rubble.webp', alt: 'شجرة زيتون تنمو فوق بيت مهدّم، ومتطوع يحمل جالون ماء نحوه' },
  },

  // snapshot of the giving platform, 14 Dec 2026: update amounts and dates by hand
  campaigns: {
    lead: 'حملات تحتاج دعمك الآن',
    title: 'اختر أين يصل',
    accent: 'خيرك',
    text: 'حملات مفتوحة الآن في قطاع غزة. ساهم في التي تختارها؛ الدفع آمن عبر منصة إنساني، ويصلك إيصال فوري.',
    open: [
      {
        id: 8658,
        title: 'مشروع سلة الخير للأسر المحتاجة في قطاع غزة',
        category: 'food',
        icon: 'food',
        image: '/images/projects/food.webp',
        raised: 9263.12,
        target: 15000,
        donors: 78,
        ends: '2026-12-24',
        virtue: { text: 'أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ', source: 'سورة البلد، 14' },
      },
      {
        id: 8911,
        title: 'سقيا الخير للعائلات النازحة في مراكز الإيواء والخيام',
        category: 'health',
        icon: 'water',
        image: '/images/field/water-fill.webp',
        raised: 1730,
        target: 10000,
        donors: 14,
        ends: '2026-12-31',
      },
      {
        id: 8926,
        title: 'الدفعة الثانية من مشروع معونة الشتاء',
        category: 'health',
        icon: 'support',
        image: '/images/field/team-walk-800.webp',
        raised: 14306.05,
        target: 60000,
        donors: 103,
        ends: '2027-01-11',
      },
    ],
    done: {
      lead: 'قصص نجاح حقيقية',
      title: 'حملات اكتملت بخيركم',
      items: [
        {
          id: 8912,
          title: 'كسوة الشتاء لـ 1000 طفل من أطفال الخيام',
          category: 'health',
          icon: 'support',
          image: '/images/field/child-gift-800.webp',
          raised: 50088.36,
          target: 50000,
        },
        {
          id: 8898,
          title: 'مشروع توفير 1000 طرد لأهل غزة',
          category: 'food',
          icon: 'food',
          image: '/images/field/parcels-shelf.webp',
          raised: 40012.98,
          target: 40000,
        },
        {
          id: 8894,
          title: 'مشروع معونة الشتاء (2) للعائلات النازحة في مراكز الإيواء',
          category: 'health',
          icon: 'support',
          image: '/images/field/team-overlook-800.webp',
          raised: 10000.49,
          target: 10000,
        },
        {
          id: 8887,
          title: 'مشروع معونة الشتاء للعائلات النازحة في قطاع غزة',
          category: 'health',
          icon: 'support',
          image: '/images/field/aid-ruins-800.webp',
          raised: 30002.68,
          target: 30000,
        },
        {
          id: 8657,
          title: 'مشروع سقيا الماء للعائلات النازحة في قطاع غزة',
          category: 'food',
          icon: 'water',
          image: '/images/field/water-truck-800.webp',
          raised: 10149.97,
          target: 10000,
        },
        {
          id: 8656,
          title: 'مشروع خيام الإيواء للعائلات النازحة في قطاع غزة',
          category: 'health',
          icon: 'support',
          image: '/images/field/team-rubble-800.webp',
          raised: 20019.37,
          target: 20000,
        },
      ],
    },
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
    secondary: { label: 'تصفّح الحملات', href: '#campaigns' },
  },
}
