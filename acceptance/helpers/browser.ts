import path from 'node:path'
import puppeteer, { type Browser, type HTTPRequest, type Page } from 'puppeteer'
import { loadFixtures } from './loadFixtures'

const fixtures = loadFixtures(['session', 'overview', 'categories', 'transactions'] as const)
const bffMocks: Record<string, unknown> = {
  '/api/session': fixtures.session,
  '/api/overview': fixtures.overview,
  '/api/categories': fixtures.categories,
  '/api/transactions': fixtures.transactions,
}

export const BASE_URL = process.env.BASE_URL ?? 'http://localhost:5173'
export const WORKSPACE_SEARCH = 'account=all&month=2026-11'
export const SNAPSHOTS_DIR = path.join(__dirname, '../__image_snapshots__')

const CHART_ANIMATION_MS = 2000
const LOADING_LABELS = [
  'Loading accounts',
  'Loading overview',
  'Loading categories',
  'Loading transactions',
]

export const seen = new Map<string, number>()
let failPath: string | undefined

export function setFailPath(path: string | undefined): void {
  failPath = path
}

function pathnameOf(url: string): string {
  try {
    return new URL(url).pathname
  } catch {
    return ''
  }
}

export async function fulfillBff(request: HTTPRequest): Promise<void> {
  const pathname = pathnameOf(request.url())
  if (!(pathname in bffMocks)) {
    await request.continue()
    return
  }

  const status = pathname === failPath ? 500 : 200
  seen.set(pathname, status)
  await request.respond({
    status,
    contentType: 'application/json',
    body: JSON.stringify(status === 200 ? bffMocks[pathname] : { error: 'Something went wrong' }),
  })
}

export async function openPage(page: Page, pathname: string): Promise<void> {
  seen.clear()
  await page.goto(`${BASE_URL}${pathname}`, { waitUntil: 'domcontentloaded' })
}

export async function launchBrowser(): Promise<{ browser: Browser; page: Page }> {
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

  const browser = await puppeteer.launch({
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
  const page = await browser.newPage()
  await page.setCacheEnabled(false)
  await page.setRequestInterception(true)
  page.on('request', (request) => {
    void fulfillBff(request)
  })
  return { browser, page }
}

export function snapshotOptions(identifier: string) {
  return {
    customSnapshotIdentifier: identifier,
    customSnapshotsDir: SNAPSHOTS_DIR,
    failureThreshold: 0.01,
    failureThresholdType: 'percent' as const,
  }
}

async function waitForPaint(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready)
  await new Promise((resolve) => setTimeout(resolve, CHART_ANIMATION_MS))
}

export async function waitUntilSettled(page: Page): Promise<void> {
  await page.waitForFunction(
    (labels: string[]) => labels.every((label) => !document.querySelector(`[aria-label="${label}"]`)),
    { timeout: 15000 },
    LOADING_LABELS,
  )
  await waitForPaint(page)
}

export async function waitForFailure(page: Page, scope: string): Promise<void> {
  await page.waitForFunction(
    (labels: string[], rootSelector: string) => {
      const settled = labels.every((label) => !document.querySelector(`[aria-label="${label}"]`))
      const root = rootSelector ? document.querySelector(rootSelector) : document.body
      return settled && Boolean(root?.textContent?.includes('Something went wrong'))
    },
    { timeout: 15000 },
    LOADING_LABELS,
    scope,
  )
  await waitForPaint(page)
}
