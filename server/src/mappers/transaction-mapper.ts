import type { GatewayDetailTransaction } from '../gateways/category-detail.js'
import type { CategoryId, TransactionDto } from '../types/dto.js'
import { centsToRand } from './money.js'

export function toTransactionDto(
  transaction: GatewayDetailTransaction,
  category: CategoryId,
  categoryLabel: string,
): TransactionDto {
  return {
    id: transaction.id,
    date: transaction.postedAt.slice(0, 10),
    merchant: transaction.merchant,
    description: transaction.description,
    category,
    categoryLabel,
    amount: centsToRand(transaction.amountCents),
  }
}
