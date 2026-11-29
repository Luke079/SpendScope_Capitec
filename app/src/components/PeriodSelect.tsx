import styled from 'styled-components'
import { usePeriod } from '../context/PeriodContext.tsx'

const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.muted};
`

const Select = styled.select`
  min-width: 180px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 10px 12px;
`

export function PeriodSelect() {
  const { from, to, options, setPeriod } = usePeriod()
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
