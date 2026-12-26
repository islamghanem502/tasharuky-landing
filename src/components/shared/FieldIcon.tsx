import type { Icon, IconProps } from '@phosphor-icons/react'
import { BowlFood, FirstAidKit, MoonStars, UsersThree } from '@phosphor-icons/react'
import type { FieldId } from '@/types/content'

const icons: Record<FieldId, Icon> = { food: BowlFood, relief: FirstAidKit, family: UsersThree, seasonal: MoonStars }

// Icon of a field of work
export default function FieldIcon({ id, ...props }: { id: FieldId } & Omit<IconProps, 'id'>) {
  const Icon = icons[id]
  return <Icon aria-hidden="true" {...props} />
}
