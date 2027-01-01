import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  meta: { title: 'عيدهم يبدأ من يدك | تشاركي', text: 'حملة عيد الفطر من تشاركي: عيدية وكسوة وفرحة لأطفال غزة.' },
  hero: {
    lead: 'عيدهم..',
    rest: ['يبدأ', 'بعيديّة', 'من يدك'],
    text: 'نوصل العيدية والكسوة وفرحة العيد إلى أطفال غزة، ليعيشوا العيد كما يستحقه كل طفل.',
    primary: { href: '/#gifts', label: 'قدّم عيديتك' },
    secondary: { href: '/#how', label: 'كيف تصل؟' },
    photo: {
      src: '/images/hero/red-envelope.webp',
      width: 1560,
      height: 976,
      small: true,
      alt: 'رجل مبتسم يطل من شباك أصفر مزيّن للعيد ويمدّ بيده ظرف عيدية أحمر من تشاركي إلى طفلة سعيدة تطل من جدار مهدّم',
    },
  },
  // TODO: sample data, replace with the real gifts, prices and sums. Keep ids, figures and photos the same in both languages.
  gifts: {
    title: 'لكل طفل فرحة عيد',
    text: 'اختر هدية أو أكثر، وساهم في عيد طفل من غزة.',
    currency: '$',
    raised: 32800,
    target: 57000,
    list: [
      {
        id: 'clothes',
        title: 'كسوة العيد',
        text: 'ملابس جديدة لطفل في صباح العيد.',
        icon: 'clothes',
        price: 25,
        photo: { src: '/images/gifts/clothes.webp', width: 840, height: 560, alt: 'طفل مبتسم في معطف جديد وجدته تحتضنه' },
        raised: 9600,
        target: 15000,
      },
      {
        id: 'eidiya',
        title: 'عيدية لطفل',
        text: 'ظرف صغير في يده، وفرحة كبيرة في قلبه.',
        icon: 'eidiya',
        price: 10,
        photo: { src: '/images/gifts/eidiya.webp', width: 840, height: 560, alt: 'طفلة تنظر إلى أعلى مبتسمة ويد كبير تمسك يدها' },
        raised: 8600,
        target: 10000,
      },
      {
        id: 'needs',
        title: 'سلة العيد',
        text: 'طعام يكفي أسرة كاملة أيام العيد.',
        icon: 'basket',
        price: 40,
        photo: { src: '/images/gifts/needs.webp', width: 840, height: 560, alt: 'أب وابنته يبتسمان أمام صندوق طعام' },
        raised: 8400,
        target: 20000,
      },
      {
        id: 'cakes',
        title: 'كعك العيد',
        text: 'كعك وحلوى تجمع أسرة صباح العيد.',
        icon: 'cakes',
        price: 15,
        photo: { src: '/images/gifts/cakes.webp', width: 840, height: 560, alt: 'جدّ مبتسم وحفيدته تسند رأسها على كتفه' },
        raised: 6200,
        target: 12000,
      },
    ],
    other: { title: 'مبلغ من اختيارك', text: 'كل مبلغ يقرّب العيد من طفل.' },
    extras: {
      title: 'زِد فرحة العيد',
      text: 'إضافات صغيرة تُكمل عيديتك، اختر منها ما تحب.',
      list: [
        { id: 'toy', title: 'لعبة العيد', icon: 'toy', price: 8 },
        { id: 'sweets', title: 'حلوى العيد', icon: 'sweets', price: 3 },
        { id: 'shoes', title: 'حذاء جديد', icon: 'shoes', price: 12 },
        { id: 'balloons', title: 'بالونات وزينة', icon: 'balloons', price: 5 },
      ],
    },
  },
  // Facts and figures from tasharuky.org and tasharuky.com
  about: {
    title: 'تشاركي.. وراء كل عيدية تصل',
    text: 'تشاركي منصة رقمية للعمل الإنساني، تابعة لمنظمة غير ربحية مسجّلة في الولايات المتحدة. نطلق الحملات، ونتابعها من لحظة مساهمتك، ونوثّق وصولها.',
    photo: {
      src: '/images/about/team.webp',
      width: 1240,
      height: 930,
      alt: 'أحد أفراد الفريق الميداني يسلّم صندوقًا إلى أم وابنتها المبتسمة',
    },
    seal: { code: '501(c)(3)', label: 'منظمة مسجّلة' },
    figures: [
      { value: 52498, label: 'داعم' },
      { value: 102, label: 'حملة نشطة' },
      { value: 18, label: 'دولة نعمل بها' },
    ],
    more: { label: 'تعرّف علينا أكثر', href: '/about' },
  },
  how: {
    title: 'كيف تصل عيديتك؟',
    steps: [
      { title: 'تختار عيديتك', text: 'اختر ما تحب أن تهديه، ويصلك إيصال مساهمتك على بريدك.' },
      { title: 'نجهّزها للعيد', text: 'يجهّز فريقنا الميداني الكسوة والهدايا قبل صباح العيد.' },
      { title: 'تصل ونوثّقها', text: 'نسلّمها إلى الطفل، وننشر لك تقريرًا بما تحقق.' },
    ],
  },
  // Answers from the policies of tasharuky.org
  questions: {
    title: 'قبل أن تقدّم عيديتك',
    list: [
      { question: 'من يوصل عيديتي؟', answer: 'فريقنا الميداني بنفسه. لا ننفّذ حملاتنا عبر شركاء أو جهات وسيطة.' },
      { question: 'كيف أعرف أنها وصلت؟', answer: 'يصلك إيصال على بريدك فور المساهمة، وبعد العيد ننشر تقريرًا بما تحقق.' },
      {
        question: 'هل الدفع آمن؟',
        answer: 'نعم. يتم الدفع عبر مزوّدي خدمات دفع مرخّصين، ولا نخزّن بيانات بطاقتك.',
        more: { label: 'سياسة الخصوصية', href: '/privacy' },
      },
      {
        question: 'أخطأت في المبلغ، ماذا أفعل؟',
        answer: 'راسلنا خلال 14 يومًا وقبل صرف المبلغ، ونردّ عليك خلال 3 أيام عمل.',
        more: { label: 'سياسة الاسترداد', href: '/refund-policy' },
      },
    ],
    contact: { text: 'لديك سؤال آخر؟ راسلنا ونردّ عليك.', more: { label: 'تواصل معنا', href: '/contact' } },
  },
  lastCall: {
    title: 'هم يرسمون العيد..\nوأنت تُحضره',
    text: 'كسوة، وعيدية، وكعك العيد. أمنيات صغيرة على جدار، تكتمل بمساهمتك.',
    give: { label: 'قدّم عيديتك', href: '/#gifts' },
    eid: '2027-03-09', // expected, to be confirmed when the moon is seen
    photo: {
      src: '/images/last-call/child-wall.webp',
      width: 1500,
      height: 1150,
      small: true,
      alt: 'طفلة بملابس قديمة ترسم العيد بالطباشير على جدار مهدّم، وأخوها الصغير يمسك بها وينظر إلى الرسمة مبتسمًا',
    },
  },
}
