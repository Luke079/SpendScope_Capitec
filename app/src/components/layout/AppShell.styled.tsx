import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

export const Shell = styled.div`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 248px 1fr;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

export const Sidebar = styled.aside`
  background: ${({ theme }) => theme.colors.navy};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  flex-direction: column;
  padding: 28px 20px;
  box-shadow: ${({ theme }) => theme.shadows.nav};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    box-shadow: none;
    padding: 16px 20px 12px;
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 36px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-bottom: 12px;
  }
`

export const Mark = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: ${({ theme }) => theme.colors.live};
  color: ${({ theme }) => theme.colors.navy};
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 18px;
`

export const BrandCopy = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.15;

  strong {
    font-size: 18px;
    letter-spacing: -0.02em;
  }

  span {
    font-size: 12px;
    opacity: 0.7;
  }
`

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    overflow-x: auto;
  }
`

export const NavItem = styled(NavLink)`
  text-decoration: none;
  color: rgba(255, 255, 255, 0.78);
  padding: 10px 12px;
  border-radius: 10px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;

  &.active {
    background: rgba(122, 193, 66, 0.16);
    color: ${({ theme }) => theme.colors.live};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`

export const CustomerCard = styled.div`
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 13px;

  strong {
    display: block;
    font-size: 14px;
    margin-bottom: 2px;
  }

  span {
    opacity: 0.7;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`

export const Main = styled.main`
  padding: 28px ${({ theme }) => theme.space.page} 48px;
  min-width: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 20px 16px 40px;
  }
`

export const MainHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`

export const HeadingBlock = styled.div`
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
