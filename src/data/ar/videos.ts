import type { VideosPage } from '@/types/content'

// Videos page, Arabic. Trial videos of the earlier project, on YouTube: they carry its name, so replace them before launch.
export const videosPage: VideosPage = {
  lead: 'الفيديوهات',
  title: 'شاهد بنفسك:',
  accent: 'قصص من الميدان',
  text: 'مقاطع من الميدان، تُريك ما تفعله مساهمات الداعمين على الأرض.',
  videos: [
    {
      id: 'rElMgBZLQRU',
      title: 'توفير خيمة إيواء لأسرة نازحة',
      poster: '/images/videos/tent.webp',
    },
    {
      id: 'qOPplnf_WZA',
      title: 'توزيع شوادر جلدية على العائلات المتضررة في فصل الشتاء',
      poster: '/images/videos/tarps.webp',
    },
    {
      id: 'VEzRaYKzgdQ',
      title: 'معونة الشتاء للأسر النازحة والمتضررة',
      poster: '/images/videos/winter.webp',
    },
    {
      id: 'AvjiLrC-wz0',
      title: 'مشاريع رمضان 2026',
      poster: '/images/videos/ramadan.webp',
    },
  ],
  cta: {
    title: 'رأيت الأثر؟ كن جزءًا منه',
    text: 'اختر حملة مفتوحة وساهم بما تستطيع، فكل مساهمة تصنع فرقًا لأسرة تنتظرها.',
  },
}
