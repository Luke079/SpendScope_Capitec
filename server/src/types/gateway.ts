export const CATEGORY_IDS = [
  'groceries',
  'transport',
  'eatingOut',
  'subscriptions',
  'housing',
  'health',
  'shopping',
  'income',
  'other',
] as const

export type CategoryId = (typeof CATEGORY_IDS)[number]

export type GatewayOwner = {
  id: string
  firstName: string
  lastName: string
}

export type GatewayAccountSummary = {
  customerId: string
  accountId: string
  accountNumber: string
  accountName: string
  product: string
}

export type GatewayAccountDetail = {
  accountNumber: string
  inceptionDate: string
  status: 'active' | 'closed'
}

export type GatewayCategoryBucket = {
  categoryId: CategoryId
  spendCents: number
  incomeCents: number
  transactionCount: number
}

export type GatewayMonthSummary = {
  month: string
  spendCents: number
  incomeCents: number
  categories: GatewayCategoryBucket[]
}

export type GatewayHistoryMonth = GatewayMonthSummary

export type GatewayDetailTransaction = {
  id: string
  postedAt: string
  merchant: string
  description: string
  amountCents: number
}

export type GatewayAccountedTransaction = GatewayDetailTransaction & {
  accountId: string
}

export type GatewayDetailMonth = {
  month: string
  spendCents: number
  incomeCents: number
  transactions: GatewayAccountedTransaction[]
}

export type GatewayCategoryDetail = {
  categoryId: CategoryId
  months: GatewayDetailMonth[]
}

export type GatewayTransaction = GatewayAccountedTransaction & {
  categoryId: CategoryId
}

export type GatewayCatalogueEntry = {
  id: CategoryId
  label: string
  keywords: string[]
}
