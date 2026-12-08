import styled, { css } from 'styled-components'

export const Field = styled.div<{ $stretch?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.muted};
  white-space: nowrap;

  ${({ $stretch }) =>
    $stretch &&
    css`
      flex: 1;
      min-width: 240px;
    `}
`

export const Label = styled.span`
  flex-shrink: 0;
`
