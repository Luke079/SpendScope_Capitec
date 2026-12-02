export const theme = {
  colors: {
    navy: '#000000',
    navyMid: '#00466E',
    live: '#00466E',
    liveHover: '#2F70EF',
    liveSoft: '#E8F0F5',
    paper: '#F4F5F7',
    white: '#FFFFFF',
    ink: '#1D1D1B',
    muted: '#5C6B7A',
    line: '#E2E8EE',
    danger: '#E63934',
    warning: '#C98400',
    overlay: 'rgba(0, 0, 0, 0.55)',
  },
  category: {
    groceries: '#00466E',
    transport: '#2F70EF',
    eatingOut: '#E63934',
    subscriptions: '#4111A4',
    housing: '#003554',
    health: '#C42A26',
    shopping: '#3A7CA5',
    income: '#2F70EF',
    other: '#8A96A3',
  },
  fonts: {
    body: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  shadows: {
    card: '0 10px 30px rgba(0, 0, 0, 0.06)',
    nav: '8px 0 24px rgba(0, 0, 0, 0.18)',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '20px',
    pill: '999px',
  },
  space: {
    page: '32px',
  },
  breakpoints: {
    tablet: '900px',
  },
} as const

export type Theme = typeof theme
