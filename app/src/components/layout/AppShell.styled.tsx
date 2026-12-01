import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

export const Header = styled.header`
  background: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.ink};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px ${({ theme }) => theme.space.page};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  position: sticky;
  top: 0;
  z-index: 20;
  overflow: visible;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 20px 16px;
    flex-wrap: wrap;
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
`

export const BrandName = styled(Link)`
  color: inherit;
  text-decoration: none;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.03em;
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.colors.navyMid};
  }
`

export const PoweredBy = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding-left: 14px;
  border-left: 1px solid ${({ theme }) => theme.colors.line};

  span {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: ${({ theme }) => theme.colors.muted};
    white-space: nowrap;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: 0;
    border-left: 0;
  }
`

export const CapitecLogo = styled.img`
  display: block;
  height: 44px;
  width: auto;
  flex-shrink: 0;
`

export const HeaderFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`

export const Main = styled.main`
  padding: 28px ${({ theme }) => theme.space.page} 48px;
  min-width: 0;
  flex: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 20px 16px 40px;
  }
`
