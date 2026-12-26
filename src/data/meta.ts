import type { Locale } from '@/i18n/strings'

// Title and description of every page that has its own HTML, per language. The page sets them on screen (usePageMeta);
// scripts/pages.mjs writes them into the HTML, and the home page's own two files carry the same text (tested).
export type PageKey = 'home' | 'campaigns' | 'stories' | 'sectors' | 'how-it-works' | 'news' | 'videos' | 'join' | 'contact'

type Meta = { title: string; description: string }

export const pageMeta: Record<PageKey, Record<Locale, Meta>> = {
  home: {
    ar: {
      title: 'منظمة أثر الإنسانية: من الإحسان إلى الإنسان',
      description: 'منظمة إنسانية تتجاوز المساعدة الآنية إلى تغيير حقيقي ومستدام في حياة الإنسان، بعمل مهني يُقاس أثره.',
    },
    en: {
      title: 'Humanitarian Impact Organization: from kindness to humankind',
      description:
        'A humanitarian organization that goes beyond immediate aid to real, lasting change in people’s lives, with professional work and measured impact.',
    },
  },
  campaigns: {
    ar: { title: 'الحملات المفتوحة | منظمة أثر الإنسانية', description: 'اختر المجال أو ابحث باسم الحملة، وتابع ما جُمع لكل حملة وما بقي حتى تكتمل.' },
    en: {
      title: 'Open campaigns | Humanitarian Impact Organization',
      description: 'Pick a field or search by name, and follow what each campaign has raised and what is left to reach its goal.',
    },
  },
  stories: {
    ar: {
      title: 'قصص النجاح | منظمة أثر الإنسانية',
      description: 'حملات اكتمل هدفها بفضل الله ثم بدعم المساهمين، فوصل الدفء والغذاء والماء والمأوى إلى الأسر النازحة.',
    },
    en: {
      title: 'Success stories | Humanitarian Impact Organization',
      description: 'Campaigns that reached their goal, thanks to God and to our supporters, bringing warmth, food, water and shelter to displaced families.',
    },
  },
  sectors: {
    ar: {
      title: 'مجالات عملنا | منظمة أثر الإنسانية',
      description: 'الأمن الغذائي، والإغاثة العاجلة، ودعم الأسرة، والبرامج الموسمية: المجالات التي نعمل فيها، وحملات كل مجال.',
    },
    en: {
      title: 'What we do | Humanitarian Impact Organization',
      description: 'Food security, urgent relief, family support and seasonal programs: the fields we work in, and the campaigns of each one.',
    },
  },
  'how-it-works': {
    ar: { title: 'كيف نعمل | منظمة أثر الإنسانية', description: 'كيف يصل عطاؤك إلى الأسر: خطوات دعم الحملات، وما نلتزم به، وأجوبة عن الأسئلة الشائعة.' },
    en: {
      title: 'How it works | Humanitarian Impact Organization',
      description: 'How your gift reaches families: the steps to support a campaign, what we commit to, and common questions.',
    },
  },
  news: {
    ar: { title: 'الأخبار | منظمة أثر الإنسانية', description: 'ما نراه في الميدان، وما نقدّمه للأسر النازحة والمتضررة.' },
    en: { title: 'News | Humanitarian Impact Organization', description: 'What we see on the ground, and what we bring to displaced and affected families.' },
  },
  videos: {
    ar: { title: 'الفيديوهات | منظمة أثر الإنسانية', description: 'مقاطع من الميدان، تُريك ما تفعله مساهمات الداعمين على الأرض.' },
    en: { title: 'Videos | Humanitarian Impact Organization', description: 'Clips from the field, showing what supporters’ contributions do on the ground.' },
  },
  join: {
    ar: { title: 'انضم إلينا | منظمة أثر الإنسانية', description: 'تطوّع معنا، أو انشر حملاتنا، أو ابدأ شراكة: اختر ما يناسبك وسنتواصل معك.' },
    en: {
      title: 'Join us | Humanitarian Impact Organization',
      description: 'Volunteer with us, spread our campaigns or start a partnership: pick what suits you and we will get in touch.',
    },
  },
  contact: {
    ar: { title: 'تواصل معنا | منظمة أثر الإنسانية', description: 'أرسل استفسارك أو راسلنا على واتساب، وسنرد عليك في أقرب وقت.' },
    en: {
      title: 'Contact us | Humanitarian Impact Organization',
      description: 'Send your question, or message us on WhatsApp, and we will reply as soon as we can.',
    },
  },
}
