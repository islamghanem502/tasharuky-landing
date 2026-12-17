import type { SectorsPage } from '@/types/content'

// Sectors page, Arabic. The fields follow the vision goals and the platform's two filters.
export const sectorsPage: SectorsPage = {
  lead: 'قطاعات عملنا',
  title: 'دعمٌ موجّه',
  accent: 'لأولويات واضحة',
  text: 'نعمل في الإغاثة والصحة والتمكين والتعليم، ونرتّب حملاتنا ضمن قطاعات واضحة ليصل عطاؤك إلى حيث تريد.',
  sectors: [
    { id: 'food', icon: 'food', field: 'food', title: 'الأمن الغذائي', text: 'سلال غذائية ووجبات تصل إلى الأسر النازحة والمتعففة، حتى لا يبيت أحد جائعًا.' },
    {
      id: 'emergency',
      icon: 'water',
      field: 'health',
      title: 'الطوارئ والإغاثة',
      text: 'مياه نقية، وخيام وأغطية شتوية، واستجابة سريعة للأسر التي فقدت مأواها ودفأها.',
    },
    { id: 'health', icon: 'health', field: 'health', title: 'الرعاية الصحية', text: 'نرعى ذوي الإعاقة ونؤهّلهم ليكونوا جزءًا فاعلًا في المجتمع.' },
    { id: 'support', icon: 'support', title: 'دعم الأيتام والأسر', text: 'نمدّ يد العون للأيتام والأسر المتعففة، ونكفل لهم حياة كريمة.' },
    { id: 'empower', icon: 'empower', title: 'تمكين المرأة والطفل', text: 'نمكّن النساء والأطفال، ونفتح لهم أبواب الأمل والاعتماد على النفس.' },
    { id: 'education', icon: 'education', title: 'التعليم والثقافة', text: 'نعزّز التعليم والوعي الثقافي، لنُطلق طاقات الأجيال.' },
  ],
  cta: { title: 'لا تعرف من أين تبدأ؟', text: 'تصفّح الحملات المفتوحة، أو راسلنا ونرشدك إلى ما يناسبك.' },
}
