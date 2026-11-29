import styled from 'styled-components'

const Box = styled.div<{ $tone?: 'default' | 'error' }>`
  background: ${({ theme, $tone }) => ($tone === 'error' ? '#FDECEC' : theme.colors.white)};
  color: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.danger : theme.colors.muted)};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadows.card};
`

const Pulse = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.md};
  min-height: 120px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  animation: pulse 1.2s ease-in-out infinite;

  @keyframes pulse {
    0%,
    100% {
      opacity: 0.55;
    }
    50% {
      opacity: 1;
    }
  }
`

export function LoadingState({ label = 'Loading' }: { label?: string }) {
  return <Pulse aria-label={label} />
}

export function ErrorState({ message }: { message: string }) {
  return <Box $tone="error">{message}</Box>
}

export function EmptyState({ message }: { message: string }) {
  return <Box>{message}</Box>
}
