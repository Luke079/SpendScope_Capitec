export const theme = {
  colors: {
    navy: '#001A4D',
    navyMid: '#0B2C6B',
    live: '#7AC142',
    liveHover: '#6BB03A',
    liveSoft: '#E7F6D8',
    paper: '#F3F5F7',
    white: '#FFFFFF',
    ink: '#12233A',
    muted: '#5C6B7A',
    line: '#E2E8EE',
    danger: '#C43A3A',
    warning: '#C98400',
    overlay: 'rgba(0, 26, 77, 0.55)',
  },
  category: {
    groceries: '#7AC142',
    transport: '#3D8BFF',
    eatingOut: '#F4A259',
    subscriptions: '#7B6CFF',
    housing: '#1B6B93',
    health: '#E05A8C',
    shopping: '#2BBBAD',
    income: '#7AC142',
    other: '#8A96A3',
  },
  fonts: {
    body: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  shadows: {
    card: '0 10px 30px rgba(0, 26, 77, 0.06)',
    nav: '8px 0 24px rgba(0, 26, 77, 0.12)',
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
