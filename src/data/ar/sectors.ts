import type { SectorsPage } from '@/types/content'

// Fields page, Arabic. The four fields of the home page; each one leads to its campaigns.
export const sectorsPage: SectorsPage = {
  lead: 'مجالات عملنا',
  title: 'دعمٌ موجّه',
  accent: 'لأولويات واضحة',
  text: 'نرتّب حملاتنا في أربعة مجالات واضحة، ليصل عطاؤك إلى حيث تريد.',
  sectors: [
    { id: 'food', title: 'الأمن الغذائي', text: 'سلال غذائية ووجبات تصل إلى الأسر النازحة والمتعففة، حتى لا يبيت أحد جائعًا.' },
    { id: 'relief', title: 'الإغاثة العاجلة', text: 'مياه نقية، وخيام وأغطية، واستجابة سريعة للأسر التي فقدت مأواها ودفأها.' },
    { id: 'family', title: 'دعم الأسرة', text: 'نمدّ يد العون للأيتام والنساء وكبار السن، ونعين الأطفال على مواصلة تعليمهم.' },
    { id: 'seasonal', title: 'البرامج الموسمية', text: 'إفطار رمضان وكسوة العيد والأضاحي، وكسوة الشتاء للأطفال.' },
  ],
  cta: { title: 'لا تعرف من أين تبدأ؟', text: 'تصفّح الحملات المفتوحة، أو راسلنا ونرشدك إلى ما يناسبك.' },
}
