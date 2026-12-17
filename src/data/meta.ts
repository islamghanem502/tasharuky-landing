import type { Locale } from '@/i18n/strings'

// Title and description of every page that has its own HTML, per language.
// The page sets them on screen (usePageMeta), and scripts/pages.mjs writes them into the HTML for search engines and share cards.
export type PageKey = 'home' | 'campaigns' | 'stories' | 'sectors' | 'how-it-works' | 'news' | 'videos' | 'join' | 'contact'

type Meta = { title: string; description: string }

export const pageMeta: Record<PageKey, Record<Locale, Meta>> = {
  home: {
    ar: { title: 'غيث الخير — إغاثة وتنمية في شمال غزة', description: 'جمعية غيث الخير: إغاثة وتنمية لأهلنا في شمال غزة، بيت لاهيا.' },
    en: {
      title: 'Gayth Alkhayre — Relief and development in North Gaza',
      description: 'Gayth Alkhayre is a charity in Beit Lahia, North Gaza, bringing clean water, food and cash support to the families who need it most.',
    },
  },
  campaigns: {
    ar: {
      title: 'الحملات المفتوحة — غيث الخير',
      description: 'حملات غيث الخير المفتوحة في شمال قطاع غزة: اختر المجال أو ابحث باسم الحملة، وتابع ما جُمع لكل حملة وما بقي حتى تكتمل.',
    },
    en: {
      title: 'Open campaigns — Gayth Alkhayre',
      description: 'Open Gayth Alkhayre campaigns in north Gaza: pick a field or search by name, and follow what each campaign has raised and what is left.',
    },
  },
  stories: {
    ar: {
      title: 'قصص النجاح — غيث الخير',
      description: 'حملات اكتمل هدفها بفضل الله ثم بدعم المساهمين، فوصل الدفء والغذاء والماء والمأوى إلى الأسر النازحة في قطاع غزة.',
    },
    en: {
      title: 'Success stories — Gayth Alkhayre',
      description:
        'Campaigns that reached their goal, thanks to God and to our supporters, bringing warmth, food, water and shelter to displaced families in Gaza.',
    },
  },
  sectors: {
    ar: {
      title: 'القطاعات — غيث الخير',
      description: 'قطاعات عمل غيث الخير: الأمن الغذائي والطوارئ والرعاية الصحية ودعم الأيتام والأسر وتمكين المرأة والطفل والتعليم.',
    },
    en: {
      title: 'Sectors — Gayth Alkhayre',
      description: 'The fields Gayth Alkhayre works in: food security, emergency relief, healthcare, orphans and families, women and children, and education.',
    },
  },
  'how-it-works': {
    ar: { title: 'آلية العمل — غيث الخير', description: 'كيف يصل عطاؤك إلى الأسر في شمال غزة: خطوات الدعم، وما نلتزم به، وأجوبة عن الأسئلة الشائعة.' },
    en: {
      title: 'How it works — Gayth Alkhayre',
      description: 'How your gift reaches families in north Gaza: the steps to support a campaign, what we commit to, and common questions.',
    },
  },
  news: {
    ar: { title: 'الأخبار — غيث الخير', description: 'أخبار جمعية غيث الخير من قطاع غزة: ما نراه في الميدان، وما نقدّمه للأسر النازحة والمتضررة.' },
    en: {
      title: 'News — Gayth Alkhayre',
      description: 'News from Gayth Alkhayre in Gaza: what we see on the ground, and what we bring to displaced and affected families.',
    },
  },
  videos: {
    ar: { title: 'الفيديوهات — غيث الخير', description: 'مقاطع من عمل جمعية غيث الخير في قطاع غزة، تُريك ما تفعله مساهمات الداعمين على الأرض.' },
    en: {
      title: 'Videos — Gayth Alkhayre',
      description: 'Clips of Gayth Alkhayre’s work in the Gaza Strip, showing what supporters’ contributions do on the ground.',
    },
  },
  join: {
    ar: { title: 'انضم إلينا — غيث الخير', description: 'تطوّع مع غيث الخير، أو انشر حملاتها، أو ابدأ شراكة مع الجمعية: اختر ما يناسبك وسنتواصل معك.' },
    en: {
      title: 'Join us — Gayth Alkhayre',
      description: 'Volunteer with Gayth Alkhayre, spread its campaigns or start a partnership: pick what suits you and we will get in touch.',
    },
  },
  contact: {
    ar: { title: 'تواصل معنا — غيث الخير', description: 'تواصل مع جمعية غيث الخير: أرسل استفسارك أو راسلنا على واتساب، وسنرد عليك في أقرب وقت.' },
    en: {
      title: 'Contact us — Gayth Alkhayre',
      description: 'Contact Gayth Alkhayre: send your question, or message us on WhatsApp, and we will reply as soon as we can.',
    },
  },
}
