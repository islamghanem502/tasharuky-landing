import type { Icon as PhosphorIcon, IconProps } from '@phosphor-icons/react'
import { Basket, BookOpenText, Carrot, Drop, FirstAidKit, HandCoins, HandHeart, MapPin, Package, Plant, UsersThree } from '@phosphor-icons/react'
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
  people: UsersThree,
  parcel: Package,
  place: MapPin,
}

// Duotone icon: lines in the text color, fill in the brand green
export default function BrandIcon({ name, className, ...rest }: { name: IconName } & IconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" weight="duotone" className={cn('[&_[opacity]]:fill-green [&_[opacity]]:opacity-30', className)} {...rest} />
}
