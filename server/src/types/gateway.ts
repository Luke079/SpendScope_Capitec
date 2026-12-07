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
