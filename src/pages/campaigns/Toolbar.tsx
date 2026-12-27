import type { FieldId } from '@/types/content'
import SearchBox from '@/components/campaign/SearchBox'
import FieldIcon from '@/components/shared/FieldIcon'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  fields: { id: FieldId; count: number }[]
  total: number
  field?: FieldId
  q: string
  onField: (f?: FieldId) => void
  onSearch: (q: string) => void
}

// Field chips and search in one bar over the intro's edge. On phones the chips scroll sideways.
export default function Toolbar({ fields, total, field, q, onField, onSearch }: Props) {
  const { t } = useLocale()

  return (
    <div className="relative -mt-8 flex flex-col gap-3 panel p-3 md:p-4 lg:flex-row lg:items-center lg:justify-between">
      <fieldset className="-mx-3 min-w-0 md:-mx-4 lg:mx-0">
        <legend className="sr-only">{t.filterField}</legend>
        <div className="no-bar flex gap-2 overflow-x-auto px-3 py-0.5 md:px-4 lg:px-0.5">
          <Chip on={!field} label={t.all} count={total} onClick={() => onField()} />
          {fields.map((f) => (
            <Chip key={f.id} on={field === f.id} icon={f.id} label={t.category[f.id]} count={f.count} onClick={() => onField(f.id)} />
          ))}
        </div>
      </fieldset>
      <SearchBox value={q} onChange={onSearch} className="lg:w-64 lg:shrink-0" />
    </div>
  )
}

type ChipProps = { on: boolean; icon?: FieldId; label: string; count: number; onClick: () => void }

// One field to show; dark when picked
function Chip({ on, icon, label, count, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-[15px] font-semibold whitespace-nowrap transition-colors duration-300',
        on ? 'bg-crimson text-ivory' : 'text-ink ring-1 ring-ink/20 ring-inset hover:bg-ivory',
      )}
    >
      {icon && <FieldIcon id={icon} className={cn('size-5', on ? 'text-gold' : 'text-crimson')} />}
      {label}
      <span className={cn('text-sm font-medium tabular-nums', on ? 'text-ivory/80' : 'text-charcoal')}>{count}</span>
    </button>
  )
}
