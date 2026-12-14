import type { Browser, Page } from 'puppeteer'
import {
  launchBrowser,
  openPage,
  seen,
  setFailPath,
  snapshotOptions,
  waitForFailure,
  waitUntilSettled,
  WORKSPACE_SEARCH,
} from '../helpers/browser'

const PAGE_PATH = `/?${WORKSPACE_SEARCH}`
const BFF_PATHS = ['/api/session', '/api/overview', '/api/categories', '/api/transactions'] as const
const BFF_FAILURES = [
  ['session', '/api/session', ''],
  ['overview', '/api/overview', '[data-qa="section-insights"]'],
  ['categories', '/api/categories', '[data-qa="section-categories"]'],
  ['transactions', '/api/transactions', '[data-qa="section-transactions"]'],
] as const

async function openSelector(page: Page, qa: string): Promise<void> {
  await page.click(`[data-qa="${qa}"]`)
  await page.waitForSelector(`[data-qa="${qa}"][aria-expanded="true"]`)
  await page.waitForFunction(
    (selector: string) => {
      const trigger = document.querySelector(selector)
      const menu = trigger?.parentElement?.querySelector('[role="listbox"]')
      if (!menu) return false
      return Number.parseFloat(getComputedStyle(menu).opacity) === 1
    },
    { timeout: 5000 },
    `[data-qa="${qa}"]`,
  )
}

async function menuOptions(page: Page): Promise<string[]> {
  return page.$$eval('[role="listbox"] [role="option"]', (options) =>
    options.map((option) => option.textContent?.replace(/\s+/g, ' ').trim() ?? ''),
  )
}

describe('dashboard', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    const launched = await launchBrowser()
    browser = launched.browser
    page = launched.page
  })

  afterAll(async () => {
    await browser?.close()
  })

  it('Page loads', async () => {
    setFailPath(undefined)
    await openPage(page, PAGE_PATH)
    await page.waitForSelector('[data-qa="page-dashboard"]')
    await page.waitForSelector('[data-qa="heading-dashboard"]')
    await waitUntilSettled(page)

    for (const path of BFF_PATHS) {
      expect(seen.get(path)).toBe(200)
    }

    const screenshot = await page.screenshot({ fullPage: true })
    expect(screenshot).toMatchImageSnapshot(snapshotOptions('dashboard-loaded'))
  })

  it('shows the open account and period selectors', async () => {
    setFailPath(undefined)
    await openPage(page, PAGE_PATH)
    await page.waitForSelector('[data-qa="page-dashboard"]')
    await waitUntilSettled(page)

    await openSelector(page, 'select-account')
    expect(await menuOptions(page)).toEqual([
      'All accounts',
      'Global One •••• 1428',
      'Live Better •••• 6543',
    ])
    let screenshot = await page.screenshot({ fullPage: true })
    expect(screenshot).toMatchImageSnapshot(snapshotOptions('dashboard-account-selector-open'))

    await openSelector(page, 'select-period')
    expect(await menuOptions(page)).toEqual(['December 2026', 'November 2026', 'October 2026'])
    screenshot = await page.screenshot({ fullPage: true })
    expect(screenshot).toMatchImageSnapshot(snapshotOptions('dashboard-period-selector-open'))
  })

  it.each(BFF_FAILURES)(
    'shows an error when the %s BFF fails',
    async (name, path, scope) => {
      setFailPath(path)
      await openPage(page, PAGE_PATH)

      if (path === '/api/session') {
        await waitForFailure(page, scope)
        expect(await page.$('[data-qa="page-dashboard"]')).toBeNull()
      } else {
        await page.waitForSelector('[data-qa="page-dashboard"]')
        await waitForFailure(page, scope)
      }

      expect(seen.get(path)).toBe(500)
      for (const other of BFF_PATHS) {
        if (other === path) continue
        expect(seen.get(other)).toBe(path === '/api/session' ? undefined : 200)
      }

      const retries = await page.$$(scope ? `${scope} [data-qa="button-retry"]` : '[data-qa="button-retry"]')
      expect(retries).toHaveLength(1)

      const screenshot = await page.screenshot({ fullPage: true })
      expect(screenshot).toMatchImageSnapshot(snapshotOptions(`dashboard-${name}-failed`))
    },
  )
})
