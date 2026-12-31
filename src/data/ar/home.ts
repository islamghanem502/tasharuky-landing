import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    lead: 'عيدهم..',
    rest: 'يبدأ بعيديّة من يدك',
    text: 'نوصل العيدية والكسوة وفرحة العيد إلى أطفال غزة، ليعيشوا العيد كما يستحقه كل طفل.',
    primary: { href: '#campaigns', label: 'قدّم عيديتك' },
    secondary: { href: '#how', label: 'كيف تصل؟' },
    photo: {
      src: '/images/hero/eidiya.webp',
      small: '/images/hero/eidiya-720.webp',
      width: 1055,
      height: 1367,
      alt: 'رجل مبتسم يطل من شباك أصفر مزيّن للعيد ويمدّ ظرف عيدية أخضر من تشاركي إلى طفلة سعيدة تطل من جدار مهدّم',
    },
  },
  // TODO: sample data, replace with the real campaigns. Keep ids, figures and photos the same in both languages.
  campaigns: {
    title: 'لكل طفل فرحة عيد',
    text: 'اختر حملتك، وساهم في عيد طفل من غزة.',
    currency: '$',
    list: [
      {
        id: 'clothes',
        title: 'كسوة العيد',
        text: 'ملابس جديدة يستقبل بها الطفل صباح العيد.',
        photo: { src: '/images/campaigns/clothes.webp', alt: 'طفل مبتسم في معطف جديد وجدته تحتضنه' },
        raised: 9600,
        target: 15000,
        give: { label: 'قدّم كسوة' },
      },
      {
        id: 'eidiya',
        title: 'عيدية لكل طفل',
        text: 'ظرف صغير في يده، وفرحة كبيرة في قلبه.',
        photo: { src: '/images/campaigns/eidiya.webp', alt: 'طفلة تنظر إلى أعلى مبتسمة ويد كبير تمسك يدها' },
        raised: 8600,
        target: 10000,
        give: { label: 'قدّم عيدية' },
      },
      {
        id: 'needs',
        title: 'احتياجات العيد',
        text: 'سلة طعام تكفي الأسرة أيام العيد.',
        photo: { src: '/images/campaigns/needs.webp', alt: 'أب وابنته يبتسمان أمام صندوق طعام' },
        raised: 8400,
        target: 20000,
        give: { label: 'قدّم سلة' },
      },
      {
        id: 'cakes',
        title: 'كعك العيد',
        text: 'كعك وحلوى تجمع العائلة صباح العيد.',
        photo: { src: '/images/campaigns/cakes.webp', alt: 'جدّ مبتسم وحفيدته تسند رأسها على كتفه' },
        raised: 6200,
        target: 12000,
        give: { label: 'قدّم كعكًا' },
      },
    ],
  },
  // Facts and figures from tasharuky.org and tasharuky.com
  about: {
    title: 'تشاركي.. وراء كل عيدية تصل',
    text: 'تشاركي منصة رقمية للعمل الإنساني، تابعة لمنظمة غير ربحية مسجّلة في الولايات المتحدة. نطلق الحملات، ونتابعها من لحظة مساهمتك، ونوثّق وصولها.',
    photo: {
      src: '/images/about/team.webp',
      small: '/images/about/team-720.webp',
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
  },
  how: {
    title: 'كيف تصل عيديتك؟',
    text: 'ثلاث خطوات، من يدك إلى يد طفل في غزة.',
    steps: [
      { title: 'تختار عيديتك', text: 'اختر الحملة والمبلغ، ويصلك إيصال مساهمتك على بريدك.' },
      { title: 'نجهّزها للعيد', text: 'يجهّز فريقنا الميداني الكسوة والهدايا قبل صباح العيد.' },
      { title: 'تصل ونوثّقها', text: 'نسلّمها إلى الطفل، وننشر لك تقريرًا بما تحقق.' },
    ],
  },
  lastCall: {
    title: 'هم يرسمون العيد..\nوأنت تُحضره',
    text: 'كسوة، وعيدية، وكعك العيد. أمنيات صغيرة على جدار، تكتمل بمساهمتك.',
    give: { label: 'قدّم عيديتك', href: '#campaigns' },
    eid: '2027-03-09', // expected, to be confirmed when the moon is seen
    photo: {
      src: '/images/last-call/wall.webp',
      small: '/images/last-call/wall-800.webp',
      width: 1440,
      height: 1150,
      alt: 'طفلة بملابس قديمة ترسم العيد بالطباشير على جدار مهدّم، وأخوها الصغير يمسك بها وينظر إلى الرسمة مبتسمًا',
    },
  },
}
