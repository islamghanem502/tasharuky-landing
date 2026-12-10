import type { Icon as PhosphorIcon, IconProps } from '@phosphor-icons/react'
import { Basket, Carrot, Drop, HandCoins, HandHeart } from '@phosphor-icons/react'
import type { IconName } from '@/types/content'
import { cn } from '@/lib/utils'

const icons: Record<IconName, PhosphorIcon> = {
  family: HandHeart,
  water: Drop,
  food: Basket,
  veg: Carrot,
  cash: HandCoins,
}

// Duotone icon in brand colors: line in the current color, soil fill.
export default function BrandIcon({ name, className, ...rest }: { name: IconName } & IconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" weight="duotone" className={cn('[&_[opacity]]:fill-soil [&_[opacity]]:opacity-90', className)} {...rest} />
}
