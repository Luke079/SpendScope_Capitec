import styled from 'styled-components'

const Box = styled.div<{ $tone?: 'default' | 'error' }>`
  background: ${({ theme, $tone }) => ($tone === 'error' ? '#FDECEC' : theme.colors.white)};
  color: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.danger : theme.colors.muted)};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadows.card};
`

const SpinnerWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
`

const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border: 3px solid ${({ theme }) => `${theme.colors.danger}33`};
  border-top-color: ${({ theme }) => theme.colors.danger};
  border-radius: 50%;
  animation: spin 0.7s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`

export function LoadingState({ label = 'Loading' }: { label?: string }) {
  return (
    <SpinnerWrap aria-label={label} role="status">
      <Spinner />
    </SpinnerWrap>
  )
}

export function ErrorState({ message }: { message: string }) {
  return <Box $tone="error">{message}</Box>
}

export function EmptyState({ message }: { message: string }) {
  return <Box>{message}</Box>
}
