import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const Grid = styled.div<{ $cols?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols = 3 }) => $cols}, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

export const Panel = styled.section`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.card};
  padding: 20px 22px;
  min-width: 0;
`

export const PageHeading = styled.div`
  a {
    display: inline-block;
    margin-bottom: 8px;
  }

  h1 {
    font-size: 28px;
    letter-spacing: -0.03em;
    line-height: 1.15;
  }

  p {
    color: ${({ theme }) => theme.colors.muted};
    margin-top: 4px;
  }
`

export const PanelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 12px;

  h2 {
    font-size: 16px;
    letter-spacing: -0.02em;
  }
`

export const TextLink = styled(Link)`
  color: ${({ theme }) => theme.colors.navyMid};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.liveHover};
  }
`

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const CategoryRow = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  text-decoration: none;
  color: inherit;
  padding: 12px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  &:first-of-type {
    border-top: 0;
  }

  strong {
    display: block;
  }

  span {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
  }
`

export const AmountCol = styled.div`
  text-align: right;
  font-weight: 700;
`

export const BarTrack = styled.div`
  height: 8px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.paper};
  margin-top: 8px;
`

export const BarFill = styled.div<{ $color: string; $width: number }>`
  width: ${({ $width }) => `${$width}%`};
  height: 100%;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ $color }) => $color};
`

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

export const SelectControl = styled.select`
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 10px 12px;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
`
