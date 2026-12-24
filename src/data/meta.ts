import type { Locale } from '@/i18n/strings'

// Title and description of every page, per language. The HTML of each page carries the same text (tested).
export type PageKey = 'home'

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
}
