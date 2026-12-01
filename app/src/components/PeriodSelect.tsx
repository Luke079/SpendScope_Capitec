import { useWorkspace } from '../context/WorkspaceContext.tsx'
import { DropdownSelect } from './DropdownSelect.tsx'

export function PeriodSelect() {
  const { from, to, options, setPeriod } = useWorkspace()
  const value = `${from}|${to}`

  return (
    <DropdownSelect
      label="Period"
      value={value}
      onChange={(next) => {
        const [nextFrom, nextTo] = next.split('|')
        if (nextFrom && nextTo) setPeriod(nextFrom, nextTo)
      }}
      data-qa="select-period"
      options={options.map((option) => ({
        value: `${option.from}|${option.to}`,
        label: option.label,
      }))}
    />
  )
}
