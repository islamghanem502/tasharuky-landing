import type { Icon as PhosphorIcon, IconProps } from '@phosphor-icons/react'
import { Basket, BookOpenText, Carrot, Drop, FirstAidKit, HandCoins, HandHeart, Plant } from '@phosphor-icons/react'
import type { IconName } from '@/types/content'
import { cn } from '@/lib/utils'

const icons: Record<IconName, PhosphorIcon> = {
  family: HandHeart,
  water: Drop,
  food: Basket,
  veg: Carrot,
  cash: HandCoins,
  support: HandHeart,
  health: FirstAidKit,
  empower: Plant,
  education: BookOpenText,
}

// Duotone icon in brand colors
export default function BrandIcon({ name, className, ...rest }: { name: IconName } & IconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" weight="duotone" className={cn('[&_[opacity]]:fill-orange [&_[opacity]]:opacity-90', className)} {...rest} />
}
