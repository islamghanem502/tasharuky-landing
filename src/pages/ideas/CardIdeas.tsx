import type { ComponentType } from 'react'
import type { Campaign } from '@/types/content'
import CampaignCard from '@/components/campaign/CampaignCard'
import Rail from '@/components/shared/Rail'
import Calm from './cards/Calm'
import Gayth from './cards/Gayth'
import Pill from './cards/Pill'
import Poster from './cards/Poster'
import Round from './cards/Round'
import type { CardProps } from './cards/parts'
import { cn } from '@/lib/utils'

type Props = { list: Campaign[] }

// Short words for the trial campaigns
const words: Record<string, { name: string; line: string }> = {
  water: { name: 'سقيا الماء', line: 'للعائلات النازحة في الخيام' },
  food: { name: 'سلة الخير', line: 'للأسر المحتاجة في قطاع غزة' },
  clothing: { name: 'كسوة الشتاء', line: 'لألف طفل في الخيام' },
  winter: { name: 'معونة الشتاء', line: 'أغطية وفراش للأسر النازحة' },
  school: { name: 'الحقيبة المدرسية', line: 'للأطفال النازحين' },
}

const Now = ({ campaign }: CardProps) => <CampaignCard campaign={campaign} href="#now" />

const ideas: { id: string; title: string; text: string; Card: ComponentType<CardProps>; size: string; band?: string }[] = [
  {
    id: 'gayth',
    title: 'كارت غيث، زي ما هو',
    text: 'بألوانه وخطه وصوره من موقع غيث.',
    Card: Gayth,
    size: 'w-[84%] max-w-[340px] pb-7 sm:w-96',
    band: 'bg-[#efeeea] py-10',
  },
  { id: 'calm', title: '1. الهادي', text: 'من غير إطار، ومفيش حاجة فوق الصورة.', Card: Calm, size: 'w-[78%] max-w-[290px] sm:w-75' },
  { id: 'poster', title: '2. الصورة هي الكارت', text: 'أقل كلام وأقوى صورة.', Card: Poster, size: 'w-[78%] max-w-[290px] sm:w-75' },
  { id: 'round', title: '3. الدايرة', text: 'الصورة نقطة من نقش الهوية، والبصمة مختومة على طرفها.', Card: Round, size: 'w-[68%] max-w-[250px] sm:w-65' },
  { id: 'pill', title: '4. الحبة', text: 'أقصر سكشن، بشكل الهوية.', Card: Pill, size: 'w-[90%] max-w-[330px] sm:w-[440px]' },
  { id: 'now', title: 'الحالي، للمقارنة', text: 'الموجود على الموقع دلوقتي.', Card: Now, size: 'w-[82%] max-w-[300px] sm:w-84' },
]

// Ideas for the campaign card, one row each, to choose from. Not linked from the site.
export default function CardIdeas({ list }: Props) {
  return (
    <main className="pb-16">
      <div className="wrap pt-10">
        <h1 className="text-3xl font-bold text-crimson">تصميمات كارت الحملة</h1>
        <p className="mt-1 text-[15px]">الحملات والأرقام والصور تجريبية.</p>
      </div>
      {ideas.map(({ id, title, text, Card, size, band }) => (
        <section key={id} id={id} aria-labelledby={`${id}-title`} className={cn('mt-12', band)}>
          <Rail
            size={size}
            head={
              <div>
                <h2 id={`${id}-title`} className="text-2xl font-bold text-blue">
                  {title}
                </h2>
                <p className="mt-1">{text}</p>
              </div>
            }
          >
            {list.map((c) => (
              <Card key={c.id} campaign={c} {...words[c.id]} />
            ))}
          </Rail>
        </section>
      ))}
    </main>
  )
}
