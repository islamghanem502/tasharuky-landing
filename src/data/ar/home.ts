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
    fields: [
      { icon: 'support', label: 'الإغاثة' },
      { icon: 'health', label: 'الصحة' },
      { icon: 'empower', label: 'الدعم النفسي والاجتماعي' },
      { icon: 'education', label: 'التعليم' },
    ],
    figures: [
      { value: 122, label: 'متطوعًا معنا' },
      { value: 1530, label: 'مساهمًا وثقوا بنا' },
    ],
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
      // samples: replace with live campaigns
      {
        id: 1,
        sample: true,
        title: 'الرغيف الخيري للأسر النازحة في شمال غزة',
        category: 'food',
        icon: 'food',
        image: '/images/field/parcels-shelf.webp',
        raised: 4200,
        target: 12000,
        donors: 41,
        ends: '2027-01-20',
      },
      {
        id: 2,
        sample: true,
        title: 'الأغطية الشتوية لأطفال الخيام',
        category: 'health',
        icon: 'support',
        image: '/images/field/child-gift-800.webp',
        raised: 7800,
        target: 20000,
        donors: 66,
        ends: '2027-01-05',
      },
      {
        id: 3,
        sample: true,
        title: 'خيام الإيواء للعائلات النازحة',
        category: 'health',
        icon: 'family',
        image: '/images/field/team-overlook-800.webp',
        raised: 11250,
        target: 35000,
        donors: 89,
        ends: '2027-01-31',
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

  partners: {
    lead: 'بالشراكة مع',
    title: 'شركاؤنا',
    accent: 'في الخير',
    items: [
      { name: 'الرباط الوطني لنصرة الشعب الفلسطيني', logo: '/images/partners/ribat.webp', place: 'موريتانيا' },
      { name: 'كاف الإنسانية', logo: '/images/partners/kaf.webp', place: 'جمعية الإصلاح · البحرين', href: 'https://kaaf.bh' }, // TODO: larger logo
      // from the live site's partner strip; TODO: their logos
      { name: 'وزارة الصحة الفلسطينية', icon: 'health', place: 'غزة' },
      { name: 'بلدية بيت لاهيا', icon: 'place', place: 'شمال غزة' },
      { name: 'وزارة التربية والتعليم العالي', icon: 'education', place: 'غزة' },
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
