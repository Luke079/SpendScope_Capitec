import styled from 'styled-components'

export const Field = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.muted};
  white-space: nowrap;
`

export const Label = styled.span`
  flex-shrink: 0;
`
