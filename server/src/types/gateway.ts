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

export type GatewayCustomer = {
  id: string
  firstName: string
  lastName: string
  accountNumber: string
  accountName: string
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

export type CustomerGateway = {
  get(customerId: string): Promise<GatewayCustomer | null>
}

export type TransactionsGateway = {
  list(customerId: string): Promise<GatewayTransaction[]>
}
