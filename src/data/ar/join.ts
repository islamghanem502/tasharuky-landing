import type { JoinPage } from '@/types/content'

// Join page, Arabic. Draft text: the association should confirm what it can offer.
export const joinPage: JoinPage = {
  lead: 'انضم إلينا',
  title: 'كن جزءًا من',
  accent: 'غيث الخير',
  text: 'أيًّا كانت طريقتك في العطاء، هناك مكان لك هنا. اختر ما يناسبك وسنتواصل معك.',
  ways: [
    {
      id: 'volunteer',
      title: 'تطوّع معنا',
      text: 'ساعد بوقتك ومهاراتك في العمل الميداني أو الإعلامي أو الإداري.',
      action: 'سجّل اهتمامك',
      topic: 'volunteer',
    },
    {
      id: 'share',
      title: 'انشر الحملات',
      text: 'شارك حملات الجمعية مع أهلك وأصدقائك، فمشاركة واحدة قد توصل الخير إلى أسرة.',
      action: 'اختر حملة',
    },
    {
      id: 'partner',
      title: 'شراكات المؤسسات',
      text: 'للجمعيات والشركات والمبادرات التي ترغب في العمل معنا على مشروع أو حملة.',
      action: 'ابدأ الحديث',
      topic: 'partner',
    },
  ],
  stepsTitle: 'كيف يبدأ الأمر؟',
  steps: [
    { title: 'أرسل رسالتك', text: 'عرّفنا بنفسك وبما تريد تقديمه.' },
    { title: 'نتواصل معك', text: 'يرد عليك فريق الجمعية على بريدك أو واتساب.' },
    { title: 'نبدأ معًا', text: 'نتفق على الدور المناسب ونبدأ العمل.' },
  ],
}
