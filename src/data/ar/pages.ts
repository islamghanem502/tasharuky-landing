import type { PagesContent } from '@/types/content'

export const pages: PagesContent = {
  // Promises from the policies of tasharuky.org
  about: {
    title: 'عن تشاركي',
    promises: {
      title: 'بماذا نلتزم؟',
      list: [
        { title: 'ننفّذ بأنفسنا', text: 'كل حملة ينفّذها فريقنا الميداني مباشرة، من دون شركاء أو جهات وسيطة.' },
        { title: 'نحمي الأطفال', text: 'لا ننشر الاسم الكامل لأي طفل ولا مكانه، ولا ننشر صورة إلا بموافقة وليّ أمره.' },
        { title: 'نحفظ بياناتك', text: 'يتم الدفع عبر مزوّدين مرخّصين، ولا نخزّن بيانات البطاقات ولا نبيع بياناتك.' },
        { title: 'نوثّق ما يصل', text: 'يصلك إيصال مساهمتك، وننشر تقريرًا بما تحقق بعد كل حملة.' },
      ],
    },
  },
  contact: {
    title: 'تواصل معنا',
    text: 'لديك سؤال عن حملة أو عن مساهمتك؟ راسلنا ونردّ عليك.',
    email: 'البريد الإلكتروني',
    write: 'اكتب لنا',
    address: 'العنوان',
    follow: 'تابعنا',
  },
  thanks: {
    title: 'شكرًا لك، عيدهم بدأ من يدك',
    text: 'يصلك إيصال مساهمتك على بريدك.',
    share: 'ادعُ من تحب',
    shareText: 'أهدِ طفلًا من غزة عيده هذا العام',
    more: { label: 'هدايا العيد', href: '/#gifts' },
  },
  notFound: {
    title: 'هذه الصفحة غير موجودة',
    text: 'ربما تغيّر الرابط. هدايا العيد ما زالت بانتظارك.',
    primary: { label: 'هدايا العيد', href: '/#gifts' },
    secondary: { label: 'تواصل معنا', href: '/contact' },
  },
}
