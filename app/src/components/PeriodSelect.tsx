import { useWorkspace } from '../context/WorkspaceContext.tsx'
import { Label, Select } from './HeaderControl.styled.tsx'

export function PeriodSelect() {
  const { from, to, options, setPeriod } = useWorkspace()
  const value = `${from}|${to}`

  return (
    <Label>
      Period
      <Select
        value={value}
        onChange={(event) => {
          const [nextFrom, nextTo] = event.target.value.split('|')
          if (nextFrom && nextTo) setPeriod(nextFrom, nextTo)
        }}
        data-qa="select-period"
      >
        {options.map((option) => (
          <option key={option.from} value={`${option.from}|${option.to}`}>
            {option.label}
          </option>
        ))}
      </Select>
    </Label>
  )
}
