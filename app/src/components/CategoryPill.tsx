import styled, { useTheme } from 'styled-components'
import type { CategoryId } from '../types/api.ts'

const Pill = styled.span<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.ink};
  border-radius: ${({ theme }) => theme.radius.pill};
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;

  i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $color }) => $color};
  }
`

export function CategoryPill({
  category,
  label,
}: {
  category: CategoryId
  label: string
}) {
  const theme = useTheme()
  return (
    <Pill $color={theme.category[category]}>
      <i />
      {label}
    </Pill>
  )
}
