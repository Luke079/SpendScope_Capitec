import type { CustomerDto } from '../types/dto.js'
import type { GatewayCustomer } from '../types/gateway.js'

export function maskAccountNumber(accountNumber: string): string {
  const digits = accountNumber.replace(/\D/g, '')
  if (digits.length < 4) return '••••'
  const last4 = digits.slice(-4)
  return `•••• ${last4}`
}

export function toCustomerDto(customer: GatewayCustomer): CustomerDto {
  return {
    displayName: `${customer.firstName} ${customer.lastName}`,
    firstName: customer.firstName,
    maskedAccount: maskAccountNumber(customer.accountNumber),
    accountName: customer.accountName,
  }
}
