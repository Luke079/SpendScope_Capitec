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

const PAGE_PATH = `/transactions?${WORKSPACE_SEARCH}`
const BFF_PATHS = ['/api/session', '/api/transactions'] as const
const BFF_FAILURES = [
  ['session', '/api/session', ''],
  ['transactions', '/api/transactions', '[data-qa="page-transactions"]'],
] as const

describe('transactions', () => {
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
    await page.waitForSelector('[data-qa="page-transactions"]')
    await page.waitForSelector('[data-qa="heading-transactions"]')
    await waitUntilSettled(page)

    for (const path of BFF_PATHS) {
      expect(seen.get(path)).toBe(200)
    }

    const screenshot = await page.screenshot({ fullPage: true })
    expect(screenshot).toMatchImageSnapshot(snapshotOptions('transactions-loaded'))
  })

  it.each(BFF_FAILURES)(
    'shows an error when the %s BFF fails',
    async (name, path, scope) => {
      setFailPath(path)
      await openPage(page, PAGE_PATH)

      if (path === '/api/session') {
        await waitForFailure(page, scope)
        expect(await page.$('[data-qa="page-transactions"]')).toBeNull()
      } else {
        await page.waitForSelector('[data-qa="page-transactions"]')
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
      expect(screenshot).toMatchImageSnapshot(snapshotOptions(`transactions-${name}-failed`))
    },
  )
})