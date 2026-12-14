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
