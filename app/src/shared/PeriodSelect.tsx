import { useApp } from '../context/AppContext.tsx'
import { DropdownSelect } from './DropdownSelect.tsx'

export function PeriodSelect() {
  const { month, options, setMonth } = useApp()

  return (
    <DropdownSelect
      label="Period"
      value={month}
      onChange={setMonth}
      data-qa="select-period"
      options={options.map((option) => ({
        value: option.month,
        label: option.label,
      }))}
    />
  )
}
