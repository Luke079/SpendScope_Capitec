import type { TransactionDto } from '../types/dto.js'
import type { GatewayTransaction } from '../types/gateway.js'
import { categoryFromMcc, labelForCategory } from './category-mapper.js'

export function centsToRand(amountCents: number): number {
  return amountCents / 100
}

export function toTransactionDto(transaction: GatewayTransaction): TransactionDto {
  const category = categoryFromMcc(transaction.merchantCategoryCode)
  return {
    id: transaction.id,
    date: transaction.postedAt.slice(0, 10),
    merchant: transaction.merchant,
    description: transaction.description,
    category,
    categoryLabel: labelForCategory(category),
    amount: centsToRand(transaction.amountCents),
  }
}
