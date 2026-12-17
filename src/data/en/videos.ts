import type { VideosPage } from '@/types/content'

// Videos page, English. Same videos as ar/videos.ts.
export const videosPage: VideosPage = {
  lead: 'Videos',
  title: 'See for yourself:',
  accent: 'stories from the field',
  text: 'Clips of Gayth Alkhayre’s work in the Gaza Strip, showing what supporters’ contributions do on the ground.',
  videos: [
    { id: 'rElMgBZLQRU', title: 'Providing a shelter tent for a displaced family', poster: '/images/videos/tent.webp' },
    { id: 'qOPplnf_WZA', title: 'Handing out leather tarps to families hit by winter weather', poster: '/images/videos/tarps.webp' },
    { id: 'VEzRaYKzgdQ', title: 'Winter aid for displaced and affected families', poster: '/images/videos/winter.webp' },
    { id: 'AvjiLrC-wz0', title: 'Ramadan projects 2026', poster: '/images/videos/ramadan.webp' },
  ],
  cta: {
    title: 'Seen the impact? Be part of it',
    text: 'Pick an open campaign and give what you can. Every contribution makes a difference to a family waiting for it.',
  },
}
