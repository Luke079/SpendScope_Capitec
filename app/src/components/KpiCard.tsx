import styled from 'styled-components'

const Card = styled.article`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.card};
  padding: 20px 22px;
  min-width: 0;
`

const Label = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
`

const Value = styled.p`
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
`

const Hint = styled.p<{ $tone?: 'up' | 'down' | 'neutral' }>`
  margin-top: 8px;
  font-size: 13px;
  color: ${({ theme, $tone }) =>
    $tone === 'up' ? theme.colors.danger : $tone === 'down' ? theme.colors.liveHover : theme.colors.muted};
`

export function KpiCard({
  label,
  value,
  hint,
  tone = 'neutral',
}: {
  label: string
  value: string
  hint?: string
  tone?: 'up' | 'down' | 'neutral'
}) {
  return (
    <Card>
      <Label>{label}</Label>
      <Value>{value}</Value>
      {hint ? <Hint $tone={tone}>{hint}</Hint> : null}
    </Card>
  )
}
