import type { AccountDto, OwnerDto, SessionDto } from '../types/dto.js'
import type {
  GatewayAccountDetail,
  GatewayAccountSummary,
  GatewayOwner,
} from '../types/gateway.js'

export function maskAccountNumber(accountNumber: string): string {
  const digits = accountNumber.replace(/\D/g, '')
  if (digits.length < 4) return '••••'
  const last4 = digits.slice(-4)
  return `•••• ${last4}`
}

export function toOwnerDto(owner: GatewayOwner): OwnerDto {
  return {
    displayName: `${owner.firstName} ${owner.lastName}`,
    firstName: owner.firstName,
  }
}

export function toAccountDto(
  summary: GatewayAccountSummary,
  detail: GatewayAccountDetail,
): AccountDto {
  return {
    accountNumber: summary.accountNumber,
    maskedNumber: maskAccountNumber(summary.accountNumber),
    accountName: summary.accountName,
    inceptionDate: detail.inceptionDate,
  }
}

export function toSessionDto(
  owner: GatewayOwner,
  accounts: Array<{ summary: GatewayAccountSummary; detail: GatewayAccountDetail }>,
): SessionDto {
  return {
    owner: toOwnerDto(owner),
    accounts: accounts.map(({ summary, detail }) => toAccountDto(summary, detail)),
  }
}
