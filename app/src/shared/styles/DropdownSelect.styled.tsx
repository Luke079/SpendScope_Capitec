import styled, { css, keyframes } from 'styled-components'

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const Wrap = styled.div<{ $open: boolean; $stretch?: boolean }>`
  position: relative;
  min-width: ${({ $stretch }) => ($stretch ? '0' : '180px')};
  flex: ${({ $stretch }) => ($stretch ? '1' : '0 0 auto')};
  z-index: ${({ $open }) => ($open ? 2 : 0)};
`

export const Trigger = styled.button<{ $open: boolean; $stretch?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-width: ${({ $stretch }) => ($stretch ? '0' : '180px')};
  max-width: ${({ $stretch }) => ($stretch ? 'none' : '260px')};
  border: 1px solid
    ${({ theme, $open }) => ($open ? theme.colors.navyMid : theme.colors.line)};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 8px 12px;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  text-align: left;
  cursor: pointer;
  box-shadow: ${({ $open, theme }) => ($open ? theme.shadows.card : 'none')};

  &:hover {
    border-color: ${({ theme }) => theme.colors.navyMid};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.navyMid};
    outline-offset: 2px;
  }
`

export const Value = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const Chevron = styled.svg<{ $open: boolean }>`
  flex-shrink: 0;
  width: 12px;
  height: 12px;
  color: ${({ theme }) => theme.colors.muted};
  transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
  transition: transform 0.15s ease;
`

export const Menu = styled.div`
  position: absolute;
  z-index: 20;
  top: calc(100% + 6px);
  left: 0;
  min-width: 100%;
  width: max-content;
  max-width: 320px;
  max-height: 280px;
  overflow-y: auto;
  padding: 6px;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  box-shadow: ${({ theme }) => theme.shadows.card};
  animation: ${fadeIn} 0.12s ease-out;
`

export const OptionButton = styled.button<{ $active: boolean; $selected: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  border: 0;
  border-radius: 6px;
  padding: 8px 10px;
  background: ${({ theme, $active, $selected }) =>
    $active || $selected ? theme.colors.liveSoft : 'transparent'};
  color: ${({ theme, $selected }) =>
    $selected ? theme.colors.navyMid : theme.colors.ink};
  font: inherit;
  font-size: 13px;
  font-weight: ${({ $selected }) => ($selected ? 600 : 500)};
  line-height: 1.3;
  text-align: left;
  cursor: pointer;

  ${({ $active, theme }) =>
    $active &&
    css`
      background: ${theme.colors.liveSoft};
    `}

  &:hover {
    background: ${({ theme }) => theme.colors.liveSoft};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.navyMid};
    outline-offset: -2px;
  }
`

export const OptionLabel = styled.span`
  min-width: 0;
  white-space: nowrap;
`

export const Check = styled.svg`
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  color: ${({ theme }) => theme.colors.navyMid};
`
