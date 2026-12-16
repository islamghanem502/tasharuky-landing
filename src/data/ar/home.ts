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
      { src: '/images/field/child-gift.webp', alt: 'متطوع من غيث الخير يجلس مع طفل ويعطيه هدية', caption: 'لحظة مع طفل من الأسر المستفيدة', focus: '40% 50%' },
      {
        src: '/images/field/water-truck.webp',
        alt: 'فريق الجمعية يعبّئ المياه من صهريج بين البيوت المهدّمة',
        caption: 'سقيا الماء من الصهريج إلى الأسر',
        focus: '55% 45%',
      },
      { src: '/images/field/team-walk.webp', alt: 'ثلاثة من فريق غيث الخير يحملون وجبات بين الخيام', caption: 'وجبات تُحمل إلى الخيام', focus: '50% 55%' },
      {
        src: '/images/field/team-overlook.webp',
        alt: 'اثنان من فريق غيث الخير يطلّان على شارع مدمّر في بيت لاهيا',
        caption: 'جولة الفريق في أحياء بيت لاهيا',
        focus: '78% 50%',
      },
    ],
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
      { value: 222942, label: 'مساهمات قدّمتموها لنا', icon: 'cash', money: true },
    ],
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

  campaigns: {
    lead: 'حملات تحتاج دعمك الآن',
    title: 'اختر أين يصل',
    accent: 'خيرك',
    text: 'حملات مفتوحة الآن في قطاع غزة. ساهم في التي تختارها؛ الدفع آمن، ويصلك إيصال فوري.',
  },

  // TODO: confirm the steps with the team
  steps: {
    lead: 'خطوات واضحة',
    title: 'كيف تصل',
    accent: 'مساهمتك؟',
    text: 'من اختيارك للحملة حتى وصول العون إلى الأسرة، خطوات واضحة تتابعها بنفسك.',
    items: [
      { icon: 'pick', title: 'اختر حملة', text: 'تصفّح الحملات المفتوحة، وتعرّف على هدف كل حملة وما بقي لها.' },
      { icon: 'secure', title: 'ساهم بأمان', text: 'ادفع بطريقة آمنة، ويصلك إيصال فوري بمساهمتك.' },
      { icon: 'deliver', title: 'نوصلها في الميدان', text: 'يجهّز فريقنا في بيت لاهيا ما تحتاجه الأسر ويوصله إليها.' },
      { icon: 'report', title: 'ترى الأثر', text: 'نشاركك صور التوزيع وأخبار الحملة حتى تكتمل.' },
    ],
  },

  field: {
    lead: 'من الميدان',
    title: 'لحظات من عمل',
    accent: 'فريقنا',
    text: 'صور حقيقية من توزيعاتنا في بيت لاهيا وشمال غزة.',
    photos: [
      { src: '/images/field/child-gift-800.webp', alt: 'متطوع من غيث الخير يجلس مع طفل ويعطيه هدية' },
      { src: '/images/field/water-fill.webp', alt: 'متطوع من غيث الخير يملأ الماء من صهريج' },
      { src: '/images/field/team-walk-800.webp', alt: 'ثلاثة من فريق غيث الخير يحملون وجبات بين الخيام' },
      { src: '/images/field/parcels-shelf.webp', alt: 'متطوعان يرتّبان وجبات على الرفوف' },
      { src: '/images/field/water-truck-800.webp', alt: 'فريق الجمعية يعبّئ المياه من صهريج بين البيوت المهدّمة' },
      { src: '/images/projects/food.webp', alt: 'متطوع من غيث الخير أمام صفوف من السلال الغذائية' },
      { src: '/images/field/aid-ruins-backdrop-800.webp', alt: 'اثنان من فريق غيث الخير يحملان المساعدات بين الركام' },
      { src: '/images/field/team-overlook-800.webp', alt: 'اثنان من فريق غيث الخير يطلّان على شارع مدمّر في بيت لاهيا' },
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

  // mock goal and totals, to confirm with the team
  closing: {
    lead: 'ابدأ أثرك اليوم',
    title: 'كل مساهمة منك قطرة،',
    accent: 'تصير غيثًا لأسرة',
    text: 'اختر الحملة الأقرب لقلبك وساهم بما تستطيع؛ فالقليل منك يصنع فرقًا كبيرًا لأسرة تنتظر في شمال غزة.',
    cta: 'ساهم الآن',
  },
}
