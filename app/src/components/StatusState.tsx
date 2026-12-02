import styled from 'styled-components'

const Box = styled.div<{ $tone?: 'default' | 'error' }>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $tone }) => ($tone === 'error' ? 'center' : 'flex-start')};
  gap: 12px;
  background: ${({ theme, $tone }) => ($tone === 'error' ? '#FDECEC' : theme.colors.white)};
  color: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.danger : theme.colors.muted)};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  text-align: ${({ $tone }) => ($tone === 'error' ? 'center' : 'left')};
`

const RetryButton = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.danger};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.danger};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 8px 14px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #fff5f5;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.danger};
    outline-offset: 2px;
  }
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

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <Box $tone="error">
      Something went wrong
      <RetryButton type="button" onClick={onRetry} data-qa="button-retry">
        Try again
      </RetryButton>
    </Box>
  )
}

export function EmptyState({ message }: { message: string }) {
  return <Box>{message}</Box>
}
