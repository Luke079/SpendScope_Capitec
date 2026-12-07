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

export type SpendCategoryDto = {
  category: CategoryId
  label: string
  amount: number
  count: number
  percent: number
}

export type CategoryTotalDto = SpendCategoryDto & {
  averageSpent: number | null
  keywords: string[]
}

export type MonthTotalDto = {
  month: string
  from: string
  to: string
  totalSpent: number
  totalInflow: number
}

export type OverviewDto = {
  period: PeriodDto
  totalSpent: number
  totalInflow: number
  averageSpent: number | null
  months: MonthTotalDto[]
  categories: SpendCategoryDto[]
}

export type TransactionsResponseDto = {
  period: PeriodDto
  transactions: TransactionDto[]
  category?: CategoryId
  label?: string
  keywords?: string[]
  averageSpent?: number | null
  months?: MonthTotalDto[]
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
