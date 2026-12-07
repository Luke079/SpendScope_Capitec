import path from 'node:path'
import puppeteer, { type Browser, type HTTPRequest, type Page } from 'puppeteer'
import { bffMocks } from '../fixtures/bff-responses'

const SNAPSHOTS_DIR = path.join(__dirname, '../__image_snapshots__')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:5173'
const DASHBOARD_PATH = '/?account=all&from=2026-11-01&to=2026-11-30'
const BFF_PATHS = ['/api/session', '/api/overview', '/api/categories', '/api/transactions'] as const
const LOADING_LABELS = [
  'Loading accounts',
  'Loading overview',
  'Loading categories',
  'Loading transactions',
]

function pathnameOf(url: string): string {
  try {
    return new URL(url).pathname
  } catch {
    return ''
  }
}

async function fulfillBff(request: HTTPRequest, fulfilled: Set<string>): Promise<void> {
  const pathname = pathnameOf(request.url())
  const body = bffMocks[pathname]
  if (!body) {
    await request.continue()
    return
  }

  fulfilled.add(pathname)
  await request.respond({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(body),
  })
}

describe('dashboard', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    try {
      const health = await fetch(BASE_URL)
      if (!health.ok) {
        throw new Error(`Unexpected status ${health.status}`)
      }
    } catch {
      throw new Error(
        `SpendScope is not running at ${BASE_URL}. Run docker compose run acceptance, which starts the UI.`,
      )
    }

    browser = await puppeteer.launch({
      headless: true,
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--font-render-hinting=none',
      ],
      defaultViewport: { width: 1280, height: 800, deviceScaleFactor: 1 },
    })
    page = await browser.newPage()
  })

  afterAll(async () => {
    await browser?.close()
  })

  it('loads after the dashboard BFF requests succeed', async () => {
    const fulfilled = new Set<string>()

    await page.setRequestInterception(true)
    page.on('request', (request) => {
      void fulfillBff(request, fulfilled)
    })

    await page.goto(`${BASE_URL}${DASHBOARD_PATH}`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('[data-qa="page-dashboard"]')
    await page.waitForSelector('[data-qa="heading-dashboard"]')
    await page.waitForFunction(
      (labels: string[]) => labels.every((label) => !document.querySelector(`[aria-label="${label}"]`)),
      { timeout: 15000 },
      LOADING_LABELS,
    )
    await page.evaluate(() => document.fonts.ready)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    for (const path of BFF_PATHS) {
      expect(fulfilled.has(path)).toBe(true)
    }

    const screenshot = await page.screenshot({ fullPage: true })
    expect(screenshot).toMatchImageSnapshot({
      customSnapshotIdentifier: 'dashboard-loaded',
      customSnapshotsDir: SNAPSHOTS_DIR,
      failureThreshold: 0.01,
      failureThresholdType: 'percent',
    })
  })
})
