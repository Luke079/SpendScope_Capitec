import styled from 'styled-components'

export const Filters = styled.form`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
`

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.muted};
  flex: 1;
  min-width: 180px;
`

export const Control = styled.input`
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 10px 12px;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
`

export const MonthList = styled.div`
  display: flex;
  flex-direction: column;
`

export const MonthLine = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  font-size: 14px;

  &:first-of-type {
    border-top: 0;
  }

  span {
    color: ${({ theme }) => theme.colors.muted};
  }
`

export const SelectControl = styled.select`
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 10px 12px;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
`
