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

export type SpendBasis = 'statement' | 'posted'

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
  accountName: string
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
  month: string
  basis: 'statement'
  totalSpent: number
  totalInflow: number
  averageSpent: number | null
  months: MonthTotalDto[]
  categories: SpendCategoryDto[]
}

export type TransactionListDto = {
  kind: 'list'
  month: string
  basis: 'posted'
  transactions: TransactionDto[]
}

export type TransactionCategoryDto = {
  kind: 'category'
  month: string
  basis: 'posted'
  category: CategoryId
  label: string
  keywords: string[]
  averageSpent: number | null
  months: MonthTotalDto[]
  transactions: TransactionDto[]
}

export type TransactionsResponseDto = TransactionListDto | TransactionCategoryDto

export type CategoriesResponseDto = {
  month: string
  basis: 'statement'
  totalSpent: number
  categories: CategoryTotalDto[]
}

export type AccountQuery = {
  accountNumber: string
  month: string
  limit?: number
}

export type TransactionQuery = AccountQuery & {
  category?: CategoryId
  q?: string
}
