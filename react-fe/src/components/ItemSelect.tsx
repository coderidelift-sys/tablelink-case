import Select, { type SingleValue } from 'react-select'
import type { Item } from '../types'

interface ItemSelectProps {
  items: Item[]
  value: string
  onChange: (itemId: string) => void
  loading?: boolean
  placeholder?: string
  className?: string
}

interface Option {
  value: string
  label: string
}

export function ItemSelect({
  items,
  value,
  onChange,
  loading = false,
  placeholder = 'All items',
  className = '',
}: ItemSelectProps) {
  const options: Option[] = [
    { value: '', label: 'All items' },
    ...items.map((i) => ({
      value: i.id,
      label: `${i.item_code} – ${i.item_name}`,
    })),
  ]

  const selected = options.find((o) => o.value === value) ?? options[0]

  return (
    <div className={className}>
      <Select<Option>
        value={selected}
        options={options}
        onChange={(v: SingleValue<Option>) => onChange(v?.value ?? '')}
        isDisabled={loading}
        placeholder={placeholder}
        isSearchable
        isClearable={false}
        classNamePrefix="select"
        classNames={{
          control: () => 'min-h-[46px] rounded-xl border border-slate-200 bg-white shadow-sm hover:border-slate-300 focus:border-emerald-500 dark:border-slate-600 dark:bg-slate-800',
          menu: () => 'rounded-xl shadow-xl dark:bg-slate-800',
          option: (state) => state.isFocused ? 'bg-emerald-50 dark:bg-emerald-900/30' : '',
          indicatorSeparator: () => 'hidden',
        }}
        styles={{ control: (base) => ({ ...base, minHeight: 46 }) }}
      />
    </div>
  )
}
