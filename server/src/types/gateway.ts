export type MerchantCategoryCode =
  | '5411'
  | '5541'
  | '4121'
  | '5812'
  | '4899'
  | '6513'
  | '5912'
  | '6010'
  | '5999'

export type GatewayOwner = {
  id: string
  firstName: string
  lastName: string
}

export type GatewayAccountSummary = {
  customerId: string
  accountNumber: string
  accountName: string
  product: string
}

export type GatewayAccountDetail = {
  accountNumber: string
  inceptionDate: string
  status: 'active' | 'closed'
}

export type GatewayTransaction = {
  id: string
  customerId: string
  accountId: string
  postedAt: string
  merchant: string
  description: string
  merchantCategoryCode: MerchantCategoryCode
  amountCents: number
  currency: 'ZAR'
}

export type OwnerGateway = {
  get(customerId: string): Promise<GatewayOwner | null>
}

export type AccountsGateway = {
  list(customerId: string): Promise<GatewayAccountSummary[]>
  getDetail(accountNumber: string): Promise<GatewayAccountDetail | null>
}

export type TransactionListQuery = {
  accountNumber: string
  from: string
  to: string
}

export type TransactionsGateway = {
  list(query: TransactionListQuery): Promise<GatewayTransaction[]>
}
