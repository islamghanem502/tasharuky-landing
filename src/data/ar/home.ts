import type { HomeContent } from '@/types/content'

export const home: HomeContent = {
  hero: {
    title: ['عيدهم يبدأ', 'من يدك'],
    text: 'عيدية وكسوة وفرحة لأطفال غزة',
    cta: { label: 'قدّم عيديتك', href: '#eidiya' },
    photo: {
      src: '/images/hero/hands.webp',
      small: '/images/hero/hands-1000.webp',
      width: 1672,
      height: 660,
      alt: 'رجل في بيت مزيّن للعيد يمدّ يده بظرف عيدية أحمر إلى طفل مبتسم خلفه بيت مهدّم',
    },
  },
}
