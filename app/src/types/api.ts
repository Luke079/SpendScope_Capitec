export type CategoryId =
  | 'groceries'
  | 'transport'
  | 'eatingOut'
  | 'subscriptions'
  | 'housing'
  | 'health'
  | 'shopping'
  | 'income'
  | 'other'

export type PeriodDto = {
  from: string
  to: string
}

export type OwnerDto = {
  displayName: string
  firstName: string
}

export type AccountDto = {
  accountNumber: string
  maskedNumber: string
  accountName: string
  inceptionDate: string
}

export type SessionDto = {
  owner: OwnerDto
  accounts: AccountDto[]
}

export type TransactionDto = {
  id: string
  date: string
  merchant: string
  description: string
  category: CategoryId
  categoryLabel: string
  amount: number
}

export type CategoryTotalDto = {
  category: CategoryId
  label: string
  amount: number
  count: number
  percent: number
}

export type OverviewDto = {
  period: PeriodDto
  previousPeriod: PeriodDto
  totalSpent: number
  totalInflow: number
  previousTotalSpent: number
  spentChangePct: number | null
}

export type TransactionsResponseDto = {
  period: PeriodDto
  transactions: TransactionDto[]
}

export type CategoriesResponseDto = {
  period: PeriodDto
  totalSpent: number
  categories: CategoryTotalDto[]
}

export type AccountQuery = {
  accountNumber: string
  from: string
  to: string
  limit?: number
}

export type PeriodQuery = AccountQuery

export type TransactionQuery = AccountQuery & {
  category?: CategoryId
  q?: string
}
