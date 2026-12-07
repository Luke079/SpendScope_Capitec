import { loadJson } from '../lib/load-json.js'
import { isCalendarMonth } from '../lib/period.js'
import { UpstreamError } from '../lib/upstream-error.js'
import {
  CATEGORY_IDS,
  type CategoryId,
  type GatewayAccountDetail,
  type GatewayAccountSummary,
  type GatewayCatalogueEntry,
  type GatewayCategoryBucket,
  type GatewayDetailTransaction,
  type GatewayHistoryMonth,
  type GatewayMonthSummary,
  type GatewayOwner,
} from '../types/gateway.js'

// In-memory stand-in for the core systems. Each gateway function is the port an
// HTTP client would implement. These checks run at load so a broken join fails
// startup instead of coming back as an empty statement.

type StoredMonthSummary = GatewayMonthSummary & { accountId: string }
type StoredHistoryMonth = GatewayHistoryMonth & { accountId: string }
type StoredDetailMonth = {
  accountId: string
  categoryId: CategoryId
  month: string
  spendCents: number
  incomeCents: number
  transactions: GatewayDetailTransaction[]
}

const owner = loadJson<GatewayOwner>(import.meta.url, '../fixtures/customer.json')
const accounts = loadJson<GatewayAccountSummary[]>(import.meta.url, '../fixtures/accounts.json')
const accountDetails = loadJson<GatewayAccountDetail[]>(import.meta.url, '../fixtures/account-details.json')
const monthSummaries = loadJson<StoredMonthSummary[]>(import.meta.url, '../fixtures/month-summaries.json')
const monthHistory = loadJson<StoredHistoryMonth[]>(import.meta.url, '../fixtures/month-history.json')
const categoryDetails = loadJson<StoredDetailMonth[]>(import.meta.url, '../fixtures/category-details.json')
const catalogue = loadJson<GatewayCatalogueEntry[]>(import.meta.url, '../fixtures/catalogue.json')

function fail(message: string): never {
  throw new Error(`Fixture integrity: ${message}`)
}

function assertMonth(month: string, where: string): void {
  if (!isCalendarMonth(month)) fail(`${where} has invalid month ${month}`)
}

function assertUnique(values: string[], label: string): Set<string> {
  const unique = new Set(values)
  if (unique.size !== values.length) fail(`duplicate ${label}`)
  return unique
}

const accountIds = assertUnique(
  accounts.map((account) => account.accountId),
  'accountId',
)
const accountNumbers = assertUnique(
  accounts.map((account) => account.accountNumber),
  'accountNumber',
)
const catalogueIds = assertUnique(
  catalogue.map((entry) => entry.id),
  'catalogue id',
)
const knownCategories = new Set<string>(CATEGORY_IDS)

for (const entry of catalogue) {
  if (!knownCategories.has(entry.id)) fail(`catalogue id ${entry.id} is not a known category`)
}

for (const detail of accountDetails) {
  if (!accountNumbers.has(detail.accountNumber)) {
    fail(`account detail ${detail.accountNumber} has no account summary`)
  }
}

for (const account of accounts) {
  if (!accountDetails.some((detail) => detail.accountNumber === account.accountNumber)) {
    fail(`missing account detail for ${account.accountNumber}`)
  }
}

function assertAccount(accountId: string, where: string): void {
  if (!accountIds.has(accountId)) fail(`${where} references unknown account ${accountId}`)
}

function assertCategory(categoryId: string, where: string): void {
  if (!catalogueIds.has(categoryId)) fail(`${where} references unknown category ${categoryId}`)
}

function assertBuckets(buckets: GatewayCategoryBucket[], where: string): void {
  for (const bucket of buckets) assertCategory(bucket.categoryId, where)
}

for (const row of monthSummaries) {
  const where = `month summary ${row.accountId} ${row.month}`
  assertAccount(row.accountId, where)
  assertMonth(row.month, where)
  assertBuckets(row.categories, where)
}

for (const row of monthHistory) {
  const where = `month history ${row.accountId} ${row.month}`
  assertAccount(row.accountId, where)
  assertMonth(row.month, where)
  assertBuckets(row.categories, where)
}

for (const row of categoryDetails) {
  const where = `category detail ${row.accountId} ${row.categoryId} ${row.month}`
  assertAccount(row.accountId, where)
  assertCategory(row.categoryId, where)
  assertMonth(row.month, where)
}

export function requireAccountIds(accountNumber: string): string[] {
  if (accountNumber === 'all') return accounts.map((account) => account.accountId)
  const match = accounts.find((account) => account.accountNumber === accountNumber)
  if (!match) throw new UpstreamError(404, 'Unknown account')
  return [match.accountId]
}

export function requireCalendarMonth(month: string): void {
  if (!isCalendarMonth(month)) throw new UpstreamError(400, 'Invalid month')
}

export const fixtureStore = {
  owner,
  accounts,
  accountDetails,
  monthSummaries,
  monthHistory,
  categoryDetails,
  catalogue,
}
