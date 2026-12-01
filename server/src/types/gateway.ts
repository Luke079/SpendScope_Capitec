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
