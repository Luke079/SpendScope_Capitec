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

export type CustomerDto = {
  displayName: string
  firstName: string
  maskedAccount: string
  accountName: string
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
  topCategories: CategoryTotalDto[]
  recentTransactions: TransactionDto[]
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

export type PeriodQuery = {
  from: string
  to: string
}

export type TransactionQuery = PeriodQuery & {
  category?: CategoryId
  q?: string
}
